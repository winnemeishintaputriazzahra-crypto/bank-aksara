/**
 * Format angka ke format mata uang Rupiah Indonesia.
 * @param {number} amount
 * @returns {string}
 */
export function formatIDR(amount) {
  const safeAmount = Number.isFinite(amount) ? amount : 0;
  return new Intl.NumberFormat('id-ID', {
    style: 'currency',
    currency: 'IDR',
    minimumFractionDigits: 0,
    maximumFractionDigits: 0
  }).format(safeAmount);
}

/**
 * Format persentase dengan koma desimal Indonesia.
 * @param {number} value
 * @returns {string}
 */
export function formatPercent(value) {
  return `${Number(value).toFixed(2).replace('.', ',')}%`;
}
