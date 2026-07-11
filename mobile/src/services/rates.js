import AsyncStorage from "@react-native-async-storage/async-storage";

const RATES_CACHE_KEY = "wayg_exchange_rates_cache";
const FALLBACK_RATES = {
  base: "TRY",
  updatedAt: "",
  rates: {
    USD: 40,
    EUR: 47,
    GBP: 55,
    JPY: 0.28,
    AED: 10.9
  }
};

function normalizeRates(data) {
  const tryRate = Number(data?.rates?.TRY || 1);
  return {
    base: "TRY",
    updatedAt: new Date().toISOString(),
    rates: {
      USD: tryRate / Number(data?.rates?.USD || 1),
      EUR: tryRate / Number(data?.rates?.EUR || 1),
      GBP: tryRate / Number(data?.rates?.GBP || 1),
      JPY: tryRate / Number(data?.rates?.JPY || 1),
      AED: tryRate / Number(data?.rates?.AED || 1)
    }
  };
}

export function formatRate(value) {
  return `${Number(value || 0).toLocaleString("tr-TR", {
    maximumFractionDigits: 2,
    minimumFractionDigits: 2
  })} TL`;
}

export async function loadExchangeRates() {
  try {
    const response = await fetch("https://open.er-api.com/v6/latest/TRY");
    const data = await response.json();
    if (!response.ok || data?.result === "error") throw new Error("rates-unavailable");
    const normalized = normalizeRates(data);
    await AsyncStorage.setItem(RATES_CACHE_KEY, JSON.stringify(normalized));
    return normalized;
  } catch (error) {
    const cached = await AsyncStorage.getItem(RATES_CACHE_KEY).catch(() => "");
    if (cached) {
      try {
        return JSON.parse(cached);
      } catch (parseError) {
        return FALLBACK_RATES;
      }
    }
    return FALLBACK_RATES;
  }
}
