/**
 * Membaca state aplikasi dari LocalStorage dengan fallback ke data awal.
 * @param {string} storageKey
 * @param {object} initialData
 * @returns {object}
 */
export function loadAppState(storageKey, initialData) {
  try {
    const stored = localStorage.getItem(storageKey);
    if (stored) {
      return JSON.parse(stored);
    }
  } catch (err) {
    console.warn('LocalStorage read error:', err);
  }

  return {
    bankProfile: initialData.bankProfile,
    currentUser: null,
    fundingProducts: initialData.fundingProducts,
    lendingProducts: initialData.lendingProducts,
    transactions: []
  };
}

/**
 * Menyimpan state aplikasi ke LocalStorage.
 * @param {string} storageKey
 * @param {object} state
 */
export function saveAppState(storageKey, state) {
  try {
    localStorage.setItem(storageKey, JSON.stringify(state));
  } catch (err) {
    console.error('Failed to save state:', err);
  }
}
