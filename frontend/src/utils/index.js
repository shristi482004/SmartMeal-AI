// src/utils/index.js

/**
 * Format a number as Indian Rupees.
 * e.g. formatINR(1760) → "₹1,760"
 */
export const formatINR = (n) =>
  '₹' + Number(n).toLocaleString('en-IN')

/**
 * Return Tailwind-style color tokens based on difficulty string.
 */
export const difficultyStyle = (level) => {
  if (level === 'Easy') return { bg: 'var(--green-light)', col: 'var(--green)' }
  if (level === 'Hard') return { bg: '#FEF2F2', col: '#991B1B' }
  return { bg: 'var(--orange-light)', col: 'var(--orange)' }
}

/**
 * Capitalise the first letter of a string.
 */
export const capitalise = (s) => s ? s[0].toUpperCase() + s.slice(1) : ''

/**
 * Truncate long strings with ellipsis.
 */
export const truncate = (str, maxLen = 80) =>
  str && str.length > maxLen ? str.slice(0, maxLen) + '…' : str
