const PRIMARY_STORAGE_KEY = "emergencyContacts";
const LEGACY_KEYS = ["saferHerEmergencyContacts"];

const hasWindowStorage = () =>
  typeof window !== "undefined" && typeof window.localStorage !== "undefined";

export const loadEmergencyContacts = () => {
  if (!hasWindowStorage()) return [];
  try {
    const primaryRaw = window.localStorage.getItem(PRIMARY_STORAGE_KEY);
    if (primaryRaw) {
      return JSON.parse(primaryRaw);
    }

    for (const key of LEGACY_KEYS) {
      const legacyRaw = window.localStorage.getItem(key);
      if (legacyRaw) {
        const parsed = JSON.parse(legacyRaw);
        window.localStorage.setItem(PRIMARY_STORAGE_KEY, legacyRaw);
        return Array.isArray(parsed) ? parsed : [];
      }
    }

    return [];
  } catch (error) {
    console.error("Failed to parse emergency contacts from storage", error);
    return [];
  }
};

export const saveEmergencyContacts = (contacts) => {
  if (!hasWindowStorage()) return;
  try {
    const payload = JSON.stringify(contacts);
    window.localStorage.setItem(PRIMARY_STORAGE_KEY, payload);
    LEGACY_KEYS.forEach((key) => {
      window.localStorage.setItem(key, payload);
    });
  } catch (error) {
    console.error("Failed to save emergency contacts", error);
  }
};

export const clearEmergencyContacts = () => {
  if (!hasWindowStorage()) return;
  try {
    window.localStorage.removeItem(PRIMARY_STORAGE_KEY);
    LEGACY_KEYS.forEach((key) => window.localStorage.removeItem(key));
  } catch (error) {
    console.error("Failed to clear emergency contacts", error);
  }
};

export const EMERGENCY_CONTACTS_STORAGE_KEY = PRIMARY_STORAGE_KEY;

export default {
  loadEmergencyContacts,
  saveEmergencyContacts,
  clearEmergencyContacts,
  EMERGENCY_CONTACTS_STORAGE_KEY,
};
