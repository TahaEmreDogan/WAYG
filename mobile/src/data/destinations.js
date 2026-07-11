export const destinations = [
  {
    id: "paris-fransa",
    city: "Paris",
    country: "Fransa",
    airportCode: "CDG",
    currency: "EUR",
    summary: "Muzeler, kafeler ve sehir yuruyusleri icin dengeli bir Avrupa rotasi.",
    image: "https://images.unsplash.com/photo-1502602898657-3e91760cbb34?w=900&q=80",
    tags: ["Kultur", "Yuruyus", "Kafe"],
    bestFor: "Ilk Avrupa tatili",
    transport: { plane: 8200, train: 9800, bus: 5600 },
    daily: { economy: 2650, standard: 3900, premium: 6800 },
    local: 780,
    extra: 950
  },
  {
    id: "tokyo-japonya",
    city: "Tokyo",
    country: "Japonya",
    airportCode: "HND",
    currency: "JPY",
    summary: "Teknoloji, yemek ve mahalle kesiflerini sevenler icin yogun bir rota.",
    image: "https://images.unsplash.com/photo-1540959733332-eab4deabeeaf?w=900&q=80",
    tags: ["Yemek", "Teknoloji", "Metro"],
    bestFor: "Uzak rota",
    transport: { plane: 25800, train: 0, bus: 0 },
    daily: { economy: 3100, standard: 4800, premium: 8200 },
    local: 900,
    extra: 1300
  },
  {
    id: "roma-italya",
    city: "Roma",
    country: "Italya",
    airportCode: "FCO",
    currency: "EUR",
    summary: "Tarih, meydanlar ve kolay planlanan yeme-icme duraklari.",
    image: "https://images.unsplash.com/photo-1552832230-c0197dd311b5?w=900&q=80",
    tags: ["Tarih", "Makarna", "Muze"],
    bestFor: "Kisa kacamak",
    transport: { plane: 7200, train: 0, bus: 5100 },
    daily: { economy: 2450, standard: 3600, premium: 6200 },
    local: 650,
    extra: 850
  },
  {
    id: "dubai-bae",
    city: "Dubai",
    country: "BAE",
    airportCode: "DXB",
    currency: "USD",
    summary: "Kisa tatil, alisveris ve modern sehir deneyimi icin net maliyetli rota.",
    image: "https://images.unsplash.com/photo-1512453979798-5ea266f8880c?w=900&q=80",
    tags: ["Modern", "Alisveris", "Gunes"],
    bestFor: "Konforlu hafta sonu",
    transport: { plane: 14600, train: 0, bus: 0 },
    daily: { economy: 2900, standard: 4700, premium: 8800 },
    local: 1150,
    extra: 1600
  },
  {
    id: "kapadokya-turkiye",
    city: "Kapadokya",
    country: "Turkiye",
    airportCode: "NAV",
    currency: "TRY",
    summary: "Balon, vadiler ve butik konaklama odakli yerli rota.",
    image: "https://images.unsplash.com/photo-1641128324972-af3212f0f6bd?w=900&q=80",
    tags: ["Doga", "Balon", "Fotograf"],
    bestFor: "Yerli deneyim",
    transport: { plane: 3100, train: 1800, bus: 1100 },
    daily: { economy: 1350, standard: 2300, premium: 4200 },
    local: 500,
    extra: 1200
  },
  {
    id: "amsterdam-hollanda",
    city: "Amsterdam",
    country: "Hollanda",
    airportCode: "AMS",
    currency: "EUR",
    summary: "Kanallar, bisiklet ve kompakt sehir kesfi icin rahat bir Avrupa plani.",
    image: "https://images.unsplash.com/photo-1534351590666-13e3e96b5017?w=900&q=80",
    tags: ["Kanal", "Bisiklet", "Muze"],
    bestFor: "Rahat kesif",
    transport: { plane: 7900, train: 0, bus: 5900 },
    daily: { economy: 2850, standard: 4300, premium: 7400 },
    local: 700,
    extra: 900
  },
  {
    id: "londra-ingiltere",
    city: "Londra",
    country: "Ingiltere",
    airportCode: "LHR",
    currency: "GBP",
    summary: "Muzeler, pazarlar, tiyatro ve pub kulturunu ayni planda birlestirir.",
    image: "https://images.unsplash.com/photo-1513635269975-59663e0ac1ad?w=900&q=80",
    tags: ["Muze", "Pazar", "Tiyatro"],
    bestFor: "Sehir klasigi",
    transport: { plane: 9300, train: 0, bus: 6400 },
    daily: { economy: 3150, standard: 5100, premium: 8900 },
    local: 980,
    extra: 1200
  },
  {
    id: "barselona-ispanya",
    city: "Barselona",
    country: "Ispanya",
    airportCode: "BCN",
    currency: "EUR",
    summary: "Deniz, mimari, tapas ve gece hayati icin canli Akdeniz rotasi.",
    image: "https://images.unsplash.com/photo-1539037116277-4db20889f2d4?w=900&q=80",
    tags: ["Deniz", "Mimari", "Tapas"],
    bestFor: "Enerjik tatil",
    transport: { plane: 7600, train: 0, bus: 5400 },
    daily: { economy: 2400, standard: 3700, premium: 6500 },
    local: 650,
    extra: 900
  },
  {
    id: "berlin-almanya",
    city: "Berlin",
    country: "Almanya",
    airportCode: "BER",
    currency: "EUR",
    summary: "Tarih, alternatif mahalleler ve gece kulturu icin esnek rota.",
    image: "https://images.unsplash.com/photo-1560969184-10fe8719e047?w=900&q=80",
    tags: ["Tarih", "Alternatif", "Gece"],
    bestFor: "Kultur karmasi",
    transport: { plane: 6900, train: 0, bus: 4600 },
    daily: { economy: 2250, standard: 3500, premium: 6100 },
    local: 620,
    extra: 760
  },
  {
    id: "viyana-avusturya",
    city: "Viyana",
    country: "Avusturya",
    airportCode: "VIE",
    currency: "EUR",
    summary: "Saraylar, klasik muzik ve duzenli sehir ici ulasim isteyenlere uygun.",
    image: "https://images.unsplash.com/photo-1516550893923-42d28e5677af?w=900&q=80",
    tags: ["Saray", "Muzik", "Kafe"],
    bestFor: "Rahat Avrupa",
    transport: { plane: 6500, train: 0, bus: 4300 },
    daily: { economy: 2350, standard: 3600, premium: 6200 },
    local: 610,
    extra: 820
  },
  {
    id: "prag-cekya",
    city: "Prag",
    country: "Cekya",
    airportCode: "PRG",
    currency: "EUR",
    summary: "Masalsi sokaklar, kaleler ve uygun Avrupa kacamaklari icin ideal.",
    image: "https://images.unsplash.com/photo-1541849546-216549ae216d?w=900&q=80",
    tags: ["Kale", "Yuruyus", "Uygun"],
    bestFor: "Butce dostu Avrupa",
    transport: { plane: 6200, train: 0, bus: 4200 },
    daily: { economy: 1850, standard: 2950, premium: 5200 },
    local: 480,
    extra: 650
  },
  {
    id: "lizbon-portekiz",
    city: "Lizbon",
    country: "Portekiz",
    airportCode: "LIS",
    currency: "EUR",
    summary: "Tepeler, tramvaylar, okyanus havasi ve sakin kafe duraklari.",
    image: "https://images.unsplash.com/photo-1500375592092-40eb2168fd21?w=900&q=80",
    tags: ["Okyanus", "Tramvay", "Kafe"],
    bestFor: "Sakin kesif",
    transport: { plane: 8800, train: 0, bus: 0 },
    daily: { economy: 2200, standard: 3300, premium: 5900 },
    local: 560,
    extra: 720
  },
  {
    id: "new-york-abd",
    city: "New York",
    country: "ABD",
    airportCode: "JFK",
    currency: "USD",
    summary: "Ikonik mahalleler, skyline, Broadway ve yogun sehir deneyimi.",
    image: "https://images.unsplash.com/photo-1485871981521-5b1fd3805eee?w=900&q=80",
    tags: ["Skyline", "Muze", "Broadway"],
    bestFor: "Buyuk sehir",
    transport: { plane: 24500, train: 0, bus: 0 },
    daily: { economy: 4200, standard: 6900, premium: 11800 },
    local: 1250,
    extra: 1800
  },
  {
    id: "bangkok-tayland",
    city: "Bangkok",
    country: "Tayland",
    airportCode: "BKK",
    currency: "USD",
    summary: "Sokak lezzetleri, tapinaklar ve uygun uzun tatiller icin guclu rota.",
    image: "https://images.unsplash.com/photo-1508009603885-50cf7c579365?w=900&q=80",
    tags: ["Yemek", "Tapinak", "Uygun"],
    bestFor: "Uzak ve ekonomik",
    transport: { plane: 19800, train: 0, bus: 0 },
    daily: { economy: 1450, standard: 2500, premium: 5200 },
    local: 360,
    extra: 650
  },
  {
    id: "seul-guney-kore",
    city: "Seul",
    country: "Guney Kore",
    airportCode: "ICN",
    currency: "USD",
    summary: "K-pop, teknoloji, sokak yemekleri ve modern mahalle kesifleri.",
    image: "https://images.unsplash.com/photo-1538485399081-7191377e8241?w=900&q=80",
    tags: ["K-pop", "Metro", "Yemek"],
    bestFor: "Modern Asya",
    transport: { plane: 23800, train: 0, bus: 0 },
    daily: { economy: 2850, standard: 4300, premium: 7600 },
    local: 720,
    extra: 1100
  },
  {
    id: "sydney-avustralya",
    city: "Sydney",
    country: "Avustralya",
    airportCode: "SYD",
    currency: "USD",
    summary: "Sahil, opera binasi, doga ve uzak rota deneyimi.",
    image: "https://images.unsplash.com/photo-1506973035872-a4ec16b8e8d9?w=900&q=80",
    tags: ["Sahil", "Doga", "Uzak"],
    bestFor: "Buyuk rota",
    transport: { plane: 36500, train: 0, bus: 0 },
    daily: { economy: 3900, standard: 6100, premium: 10500 },
    local: 1100,
    extra: 1500
  },
  {
    id: "marakes-fas",
    city: "Marakes",
    country: "Fas",
    airportCode: "RAK",
    currency: "USD",
    summary: "Renkli pazarlar, riad konaklamalari ve farkli kultur deneyimi.",
    image: "https://images.unsplash.com/photo-1548018560-c7196548e84d?w=900&q=80",
    tags: ["Pazar", "Riad", "Kultur"],
    bestFor: "Farkli deneyim",
    transport: { plane: 11200, train: 0, bus: 0 },
    daily: { economy: 1550, standard: 2650, premium: 5200 },
    local: 360,
    extra: 720
  },
  {
    id: "atina-yunanistan",
    city: "Atina",
    country: "Yunanistan",
    airportCode: "ATH",
    currency: "EUR",
    summary: "Antik tarih, ada gecisi ve kisa Akdeniz molasi icin yakin rota.",
    image: "https://images.unsplash.com/photo-1555993539-1732b0258235?w=900&q=80",
    tags: ["Tarih", "Ada", "Akdeniz"],
    bestFor: "Yakin yurtdisi",
    transport: { plane: 5400, train: 0, bus: 3600 },
    daily: { economy: 2050, standard: 3200, premium: 5700 },
    local: 520,
    extra: 780
  },
  {
    id: "stockholm-isvec",
    city: "Stockholm",
    country: "Isvec",
    airportCode: "ARN",
    currency: "EUR",
    summary: "Adalar, tasarim, duzenli sehir yasami ve kuzey atmosferi.",
    image: "https://images.unsplash.com/photo-1509356843151-3e7d96241e11?w=900&q=80",
    tags: ["Tasarim", "Ada", "Kuzey"],
    bestFor: "Iskandinav deneyimi",
    transport: { plane: 9200, train: 0, bus: 0 },
    daily: { economy: 3300, standard: 5200, premium: 9000 },
    local: 980,
    extra: 1150
  },
  {
    id: "bali-endonezya",
    city: "Bali",
    country: "Endonezya",
    airportCode: "DPS",
    currency: "USD",
    summary: "Plaj, pirinc tarlalari, yoga ve uzun kalislar icin populer ada.",
    image: "https://images.unsplash.com/photo-1537996194471-e657df975ab4?w=900&q=80",
    tags: ["Plaj", "Yoga", "Doga"],
    bestFor: "Uzun tatil",
    transport: { plane: 26500, train: 0, bus: 0 },
    daily: { economy: 1650, standard: 2900, premium: 6500 },
    local: 420,
    extra: 780
  },
  {
    id: "mardin-turkiye",
    city: "Mardin",
    country: "Turkiye",
    airportCode: "MQM",
    currency: "TRY",
    summary: "Tas sokaklar, gastronomi ve kultur odakli yerli kesif.",
    image: "https://images.unsplash.com/photo-1604156788856-1cf6792b24d9?w=900&q=80",
    tags: ["Gastronomi", "Kultur", "Tarih"],
    bestFor: "Yerli kultur",
    transport: { plane: 3600, train: 0, bus: 1600 },
    daily: { economy: 1200, standard: 2050, premium: 3800 },
    local: 360,
    extra: 620
  },
  {
    id: "trabzon-turkiye",
    city: "Trabzon",
    country: "Turkiye",
    airportCode: "TZX",
    currency: "TRY",
    summary: "Yaylalar, Karadeniz mutfagi ve doga agirlikli yerli rota.",
    image: "https://images.unsplash.com/photo-1599687258424-17f29a6619fe?w=900&q=80",
    tags: ["Yayla", "Doga", "Yemek"],
    bestFor: "Doga molasi",
    transport: { plane: 3100, train: 0, bus: 1250 },
    daily: { economy: 1150, standard: 1900, premium: 3500 },
    local: 420,
    extra: 650
  },
  {
    id: "antalya-turkiye",
    city: "Antalya",
    country: "Turkiye",
    airportCode: "AYT",
    currency: "TRY",
    summary: "Deniz, antik kentler ve kolay planlanan yaz tatili.",
    image: "https://images.unsplash.com/photo-1598257006626-48b0c252070d?w=900&q=80",
    tags: ["Deniz", "Antik", "Yaz"],
    bestFor: "Yaz tatili",
    transport: { plane: 2600, train: 0, bus: 950 },
    daily: { economy: 1500, standard: 2600, premium: 5200 },
    local: 430,
    extra: 850
  }
];

export const travelStyles = {
  economy: { label: "Ekonomi", detail: "Akilli butce" },
  standard: { label: "Standart", detail: "Dengeli plan" },
  premium: { label: "Premium", detail: "Konforlu" }
};

export const transports = {
  plane: { label: "Ucak" },
  train: { label: "Tren" },
  bus: { label: "Otobus" }
};

export const originCities = [
  "Istanbul",
  "Ankara",
  "Izmir",
  "Antalya",
  "Adana",
  "Trabzon",
  "Bursa",
  "Konya",
  "Kayseri",
  "Gaziantep",
  "Diyarbakir",
  "Samsun",
  "Berlin",
  "Londra",
  "Paris",
  "Amsterdam",
  "Viyana",
  "Dubai",
  "New York"
];

const monthNames = ["Oca", "Sub", "Mar", "Nis", "May", "Haz", "Tem", "Agu", "Eyl", "Eki", "Kas", "Ara"];
const defaultOriginCity = "Istanbul";

export function findDestination(id) {
  return destinations.find((destination) => destination.id === id) || destinations[0];
}

function parseIsoDate(value) {
  if (typeof value !== "string") return null;
  const match = value.trim().match(/^(\d{4})-(\d{2})-(\d{2})$/);
  if (!match) return null;
  const year = Number(match[1]);
  const month = Number(match[2]);
  const day = Number(match[3]);
  const parsed = new Date(year, month - 1, day);
  if (
    parsed.getFullYear() !== year ||
    parsed.getMonth() !== month - 1 ||
    parsed.getDate() !== day
  ) {
    return null;
  }
  return parsed;
}

function toIsoDate(date) {
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, "0");
  const day = String(date.getDate()).padStart(2, "0");
  return `${year}-${month}-${day}`;
}

function diffDays(startDate, endDate) {
  const startUtc = Date.UTC(startDate.getFullYear(), startDate.getMonth(), startDate.getDate());
  const endUtc = Date.UTC(endDate.getFullYear(), endDate.getMonth(), endDate.getDate());
  return Math.round((endUtc - startUtc) / 86400000);
}

export function getDefaultStartDateIso() {
  const date = new Date();
  date.setDate(date.getDate() + 14);
  return toIsoDate(date);
}

export function shiftIsoDate(value, offsetDays) {
  const date = parseIsoDate(value) || new Date();
  date.setDate(date.getDate() + offsetDays);
  return toIsoDate(date);
}

export function addDaysToIsoDate(value, daysToAdd) {
  return shiftIsoDate(value, daysToAdd);
}

export function normalizeIsoDate(value) {
  const parsed = parseIsoDate(value);
  return parsed ? toIsoDate(parsed) : getDefaultStartDateIso();
}

export function normalizeEndDate(startDate, endDate) {
  const start = parseIsoDate(startDate) || parseIsoDate(getDefaultStartDateIso());
  const end = parseIsoDate(endDate);
  if (!end || end < start) return toIsoDate(start);
  return toIsoDate(end);
}

export function getTripDayCount(startDate, endDate) {
  const start = parseIsoDate(startDate) || parseIsoDate(getDefaultStartDateIso());
  const end = parseIsoDate(normalizeEndDate(toIsoDate(start), endDate));
  return Math.max(1, diffDays(start, end) + 1);
}

function formatDayMonth(date) {
  return `${date.getDate()} ${monthNames[date.getMonth()]}`;
}

export function formatIsoDate(value) {
  const parsed = parseIsoDate(value);
  if (!parsed) return "Tarih yok";
  return `${formatDayMonth(parsed)} ${parsed.getFullYear()}`;
}

export function formatDateRange(startDate, endDate) {
  const start = parseIsoDate(startDate);
  const end = parseIsoDate(endDate || startDate);
  if (!start || !end) return "Tarih yok";
  if (toIsoDate(start) === toIsoDate(end)) return formatIsoDate(startDate);
  if (start.getFullYear() === end.getFullYear()) {
    return `${formatDayMonth(start)} - ${formatDayMonth(end)} ${end.getFullYear()}`;
  }
  return `${formatIsoDate(startDate)} - ${formatIsoDate(endDate)}`;
}

export function getPlanOrigin(plan) {
  return plan?.originCity?.trim() || defaultOriginCity;
}

export function estimateTrip({ destination, days, travelStyle, transport, originCity, startDate, endDate }) {
  const safeStartDate = normalizeIsoDate(startDate);
  const safeEndDate = endDate
    ? normalizeEndDate(safeStartDate, endDate)
    : addDaysToIsoDate(safeStartDate, Math.max(1, Number(days) || 1) - 1);
  const safeDays = getTripDayCount(safeStartDate, safeEndDate);
  const safeOriginCity = originCity?.trim() || defaultOriginCity;
  const dailyBase = destination.daily[travelStyle] || destination.daily.standard;
  const transportCost = destination.transport[transport] || destination.transport.plane || 0;
  const dailyTotal = dailyBase + destination.local + destination.extra;
  const total = transportCost + dailyTotal * safeDays;

  return {
    id: `${destination.id}-${Date.now()}`,
    destinationId: destination.id,
    originCity: safeOriginCity,
    city: destination.city,
    country: destination.country,
    days: safeDays,
    startDate: safeStartDate,
    endDate: safeEndDate,
    travelStyle,
    transport,
    dailyTotal,
    transportCost,
    total,
    createdAt: new Date().toISOString()
  };
}

export function formatTry(value) {
  const rounded = Math.round(Number(value) || 0);
  return `${rounded.toLocaleString("tr-TR")} TL`;
}
