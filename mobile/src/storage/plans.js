import AsyncStorage from "@react-native-async-storage/async-storage";

const PLANS_KEY = "wayg_mobile_saved_plans";

export async function loadSavedPlans() {
  const raw = await AsyncStorage.getItem(PLANS_KEY);
  if (!raw) return [];
  try {
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed : [];
  } catch (error) {
    return [];
  }
}

export async function saveTripPlan(plan) {
  const current = await loadSavedPlans();
  const next = [plan, ...current.filter((item) => item.id !== plan.id)].slice(0, 30);
  await AsyncStorage.setItem(PLANS_KEY, JSON.stringify(next));
  return next;
}

export async function deleteTripPlan(planId) {
  const current = await loadSavedPlans();
  const next = current.filter((item) => item.id !== planId);
  await AsyncStorage.setItem(PLANS_KEY, JSON.stringify(next));
  return next;
}

export async function clearTripPlans() {
  await AsyncStorage.removeItem(PLANS_KEY);
  return [];
}
