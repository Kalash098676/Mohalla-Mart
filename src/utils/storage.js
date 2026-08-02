export async function loadKey(key, fallback) {
  try {
    if (window.storage && typeof window.storage.get === "function") {
      const r = await window.storage.get(key, true);
      return r ? JSON.parse(r.value) : fallback;
    }
    const local = localStorage.getItem(key);
    return local ? JSON.parse(local) : fallback;
  } catch (e) {
    return fallback;
  }
}

export async function saveKey(key, value) {
  try {
    if (window.storage && typeof window.storage.set === "function") {
      await window.storage.set(key, JSON.stringify(value), true);
    } else {
      localStorage.setItem(key, JSON.stringify(value));
    }
  } catch (e) {
    console.error("storage save failed", key, e);
  }
}
