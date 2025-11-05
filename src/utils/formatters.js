/**
 * General formatting utilities
 */

/**
 * Formats an array of category objects into a comma-separated string
 * @param {Array<{title: string}>} categories - Array of category objects
 * @returns {string} Comma-separated category titles
 */
export const formatCategories = (categories) => {
  if (!categories || !Array.isArray(categories) || categories.length === 0) {
    return '';
  }
  return categories.map((category) => category.title).join(', ');
};

/**
 * Formats a phone number to a readable format
 * @param {string} phone - Phone number (e.g., "+14159083801")
 * @returns {string} Formatted phone number
 */
export const formatPhoneNumber = (phone) => {
  if (!phone) return '';
  return phone;
};

/**
 * Formats price level to dollar signs
 * @param {string} price - Price level (e.g., "$$")
 * @returns {string} Price level or empty string
 */
export const formatPrice = (price) => {
  return price || '';
};

/**
 * Truncates text to a specified length
 * @param {string} text - Text to truncate
 * @param {number} maxLength - Maximum length
 * @returns {string} Truncated text with ellipsis if needed
 */
export const truncateText = (text, maxLength) => {
  if (!text || text.length <= maxLength) {
    return text;
  }
  return `${text.slice(0, maxLength)}...`;
};
