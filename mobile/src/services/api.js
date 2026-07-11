import { ENDPOINTS } from "../config/endpoints";
import { getFirebaseIdToken } from "./firebase";

const AIRPORT_MAP = {
  Istanbul: "IST",
  Ankara: "ESB",
  Izmir: "ADB",
  Antalya: "AYT",
  Adana: "ADA",
  Trabzon: "TZX"
};

const styleMultipliers = {
  economy: { stay: 0.82, food: 0.82, local: 0.9, extra: 0.78 },
  standard: { stay: 1, food: 1, local: 1, extra: 1 },
  premium: { stay: 1.55, food: 1.45, local: 1.22, extra: 1.55 }
};

function extractAssistantAnswer(payload) {
  if (Array.isArray(payload?.answer)) return payload.answer.filter(Boolean).join("\n\n");
  if (typeof payload?.answer === "string") return payload.answer;
  if (typeof payload?.message === "string") return payload.message;
  return "";
}

function parsePrice(value) {
  if (typeof value === "number") return value;
  if (!value) return null;
  const raw = String(value).replace(/[^\d.,]/g, "");
  const lastComma = raw.lastIndexOf(",");
  const lastDot = raw.lastIndexOf(".");
  let normalized = raw;
  if (lastComma >= 0 && lastDot >= 0) {
    normalized = lastComma > lastDot ? raw.replace(/\./g, "").replace(",", ".") : raw.replace(/,/g, "");
  } else if (lastComma >= 0) {
    const decimals = raw.length - lastComma - 1;
    normalized = decimals === 3 ? raw.replace(/,/g, "") : raw.replace(",", ".");
  } else if (lastDot >= 0) {
    const decimals = raw.length - lastDot - 1;
    normalized = decimals === 3 ? raw.replace(/\./g, "") : raw;
  }
  const parsed = Number(normalized);
  return Number.isFinite(parsed) && parsed > 0 ? parsed : null;
}

async function fetchJson(url, timeoutMs = 22000) {
  const controller = new AbortController();
  const timeout = setTimeout(() => controller.abort(), timeoutMs);
  try {
    const response = await fetch(url, { signal: controller.signal });
    const payload = await response.json().catch(() => ({}));
    if (!response.ok) throw new Error(payload?.error || `HTTP ${response.status}`);
    return payload;
  } finally {
    clearTimeout(timeout);
  }
}

async function fetchExplore(params) {
  const urlParams = new URLSearchParams(params);
  return fetchJson(`${ENDPOINTS.exploreCity}?${urlParams.toString()}`);
}

async function fetchLiveRates() {
  try {
    const data = await fetchJson("https://open.er-api.com/v6/latest/TRY");
    return {
      TRY: 1,
      USD: 1 / Number(data.rates?.TRY || 1),
      EUR: Number(data.rates?.EUR || 0) / Number(data.rates?.TRY || 1),
      GBP: Number(data.rates?.GBP || 0) / Number(data.rates?.TRY || 1),
      JPY: Number(data.rates?.JPY || 0) / Number(data.rates?.TRY || 1)
    };
  } catch (error) {
    return { TRY: 1, USD: 1 / 40, EUR: 1 / 47, GBP: 1 / 55, JPY: 1 / 0.28 };
  }
}

function toTry(amount, currency, rates) {
  if (currency === "TRY") return amount;
  const tryPerUnit = 1 / (rates[currency] || 1);
  return amount * tryPerUnit;
}

async function fetchFlightPrice({ originCity, destination, startDate, endDate }) {
  if (!destination.airportCode) return null;
  const originCode = AIRPORT_MAP[originCity] || "IST";
  const payload = await fetchExplore({
    engine: "google_flights",
    departure_id: originCode,
    arrival_id: destination.airportCode,
    outbound_date: startDate,
    return_date: endDate,
    currency: "TRY"
  });
  const data = payload.data || payload;
  const price =
    data.best_flights?.[0]?.price ||
    data.other_flights?.[0]?.price ||
    data.price_insights?.lowest_price;
  return parsePrice(price);
}

async function fetchHotelNightlyAverage({ destination, startDate, endDate }) {
  const payload = await fetchExplore({
    engine: "google_hotels",
    q: `${destination.city} hotels`,
    check_in_date: startDate,
    check_out_date: endDate,
    currency: "TRY"
  });
  const data = payload.data || payload;
  const prices = (data.properties || [])
    .slice(0, 6)
    .map((property) => parsePrice(property.rate_per_night?.lowest || property.total_rate?.lowest))
    .filter(Boolean);
  if (!prices.length) return null;
  return prices.reduce((sum, price) => sum + price, 0) / prices.length;
}

async function fetchTeleportCosts(city) {
  const searchData = await fetchJson(`https://api.teleport.org/api/cities/?search=${encodeURIComponent(city)}`);
  const cityUrl = searchData._embedded?.["city:search-results"]?.[0]?._links?.["city:item"]?.href;
  if (!cityUrl) return null;
  const cityData = await fetchJson(cityUrl);
  const urbanAreaUrl = cityData._links?.["city:urban_area"]?.href;
  if (!urbanAreaUrl) return null;
  const detailsData = await fetchJson(`${urbanAreaUrl}details/`);
  const costCategory = detailsData.categories?.find((category) => category.id === "COST-OF-LIVING")?.data || [];
  return {
    mealUSD: costCategory.find((item) => item.id === "RESTAURANT-MEAL")?.currency_amount_value || 0,
    transportUSD:
      costCategory.find((item) => item.id === "PUBLIC-TRANSPORT-SINGLE-TICKET")?.currency_amount_value || 0
  };
}

export async function calculateLiveTripEstimate({ fallbackEstimate, destination, travelStyle, transport }) {
  const rates = await fetchLiveRates();
  const multipliers = styleMultipliers[travelStyle] || styleMultipliers.standard;
  const nights = Math.max(fallbackEstimate.days - 1, 1);
  const sources = [];

  const [flightResult, hotelResult, teleportResult] = await Promise.allSettled([
    transport === "plane"
      ? fetchFlightPrice({
          originCity: fallbackEstimate.originCity,
          destination,
          startDate: fallbackEstimate.startDate,
          endDate: fallbackEstimate.endDate
        })
      : Promise.resolve(null),
    fetchHotelNightlyAverage({
      destination,
      startDate: fallbackEstimate.startDate,
      endDate: fallbackEstimate.endDate
    }),
    fetchTeleportCosts(destination.city)
  ]);

  const flightPrice = flightResult.status === "fulfilled" ? flightResult.value : null;
  const hotelNightly = hotelResult.status === "fulfilled" ? hotelResult.value : null;
  const teleportCosts = teleportResult.status === "fulfilled" ? teleportResult.value : null;

  const transportCost = flightPrice || fallbackEstimate.transportCost;
  sources.push({
    label: "Ulasim",
    status: flightPrice ? "live" : "fallback",
    text: flightPrice ? "Google Flights / SerpApi" : "WAYG tahmini"
  });

  const stayDaily = hotelNightly
    ? hotelNightly * multipliers.stay
    : Math.max(fallbackEstimate.dailyTotal * 0.46 * multipliers.stay, 900);
  sources.push({
    label: "Konaklama",
    status: hotelNightly ? "live" : "fallback",
    text: hotelNightly ? "Google Hotels / SerpApi" : "WAYG tahmini"
  });

  const foodDaily = teleportCosts?.mealUSD
    ? toTry(teleportCosts.mealUSD * 3 * multipliers.food, "USD", rates)
    : fallbackEstimate.dailyTotal * 0.32 * multipliers.food;
  const localDaily = teleportCosts?.transportUSD
    ? toTry(teleportCosts.transportUSD * 2 * multipliers.local, "USD", rates)
    : fallbackEstimate.dailyTotal * 0.11 * multipliers.local;
  sources.push({
    label: "Yeme-icme / sehir ici",
    status: teleportCosts?.mealUSD ? "live" : "fallback",
    text: teleportCosts?.mealUSD ? "Teleport cost of living" : "WAYG tahmini"
  });

  const extraDaily = Math.max(fallbackEstimate.dailyTotal * 0.16 * multipliers.extra, 350);
  const stayTotal = stayDaily * nights;
  const foodTotal = foodDaily * fallbackEstimate.days;
  const localTotal = localDaily * fallbackEstimate.days;
  const extraTotal = extraDaily * fallbackEstimate.days;
  const total = transportCost + stayTotal + foodTotal + localTotal + extraTotal;

  return {
    ...fallbackEstimate,
    id: `${fallbackEstimate.id}-live`,
    total,
    transportCost,
    dailyTotal: (stayTotal + foodTotal + localTotal + extraTotal) / fallbackEstimate.days,
    stayTotal,
    foodTotal,
    localTotal,
    extraTotal,
    calculatedAt: new Date().toISOString(),
    isLiveEstimate: true,
    sources
  };
}

export async function askWaygAssistant({ city, question, history = [] }) {
  const token = await getFirebaseIdToken();
  const headers = {
    "Content-Type": "application/json"
  };

  if (token) headers.Authorization = `Bearer ${token}`;

  const response = await fetch(ENDPOINTS.assistant, {
    method: "POST",
    headers,
    body: JSON.stringify({ city, question, history })
  });

  const payload = await response.json().catch(() => ({}));
  if (!response.ok) {
    throw new Error(payload?.error || `WAYG AI HTTP ${response.status}`);
  }

  return {
    text: extractAssistantAnswer(payload) || "Su an net bir yanit uretemedim, tekrar dener misin?",
    remaining: payload?.remaining
  };
}
