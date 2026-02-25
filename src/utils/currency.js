/**
 * Format a number as Indian Rupees
 * @param {number} amount - The amount to format
 * @returns {string} Formatted currency string with ₹ symbol
 */
export const formatINR = (amount) => {
  if (amount === null || amount === undefined || isNaN(amount)) {
    return '₹0';
  }
  
  // Use Indian locale formatting
  return new Intl.NumberFormat('en-IN', {
    style: 'currency',
    currency: 'INR',
    minimumFractionDigits: 0,
    maximumFractionDigits: 0,
  }).format(amount);
};

/**
 * Parse a formatted INR string back to number
 * @param {string} formattedAmount - The formatted amount string
 * @returns {number} The parsed number
 */
export const parseINR = (formattedAmount) => {
  if (!formattedAmount) return 0;
  return parseInt(formattedAmount.replace(/[₹,\s]/g, ''), 10) || 0;
};

export default formatINR;
