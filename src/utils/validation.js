/**
 * Validasi 6-digit PIN numerik.
 * @param {string} pin
 * @returns {boolean}
 */
export function isValidPin(pin) {
  return typeof pin === 'string' && /^\d{6}$/.test(pin.trim());
}

/**
 * Validasi angka positif dengan batas minimum opsional.
 * @param {number} value
 * @param {number} min
 * @returns {boolean}
 */
export function isValidAmount(value, min = 1) {
  return typeof value === 'number' && !Number.isNaN(value) && value >= min;
}

/**
 * Format tanggal transaksi YYYY-MM-DD HH:mm.
 * @param {Date} date
 * @returns {string}
 */
export function formatTransactionDate(date = new Date()) {
  const yyyy = date.getFullYear();
  const mm = String(date.getMonth() + 1).padStart(2, '0');
  const dd = String(date.getDate()).padStart(2, '0');
  const hh = String(date.getHours()).padStart(2, '0');
  const min = String(date.getMinutes()).padStart(2, '0');
  return `${yyyy}-${mm}-${dd} ${hh}:${min}`;
}
