/**
 * Validation utilities
 */

/**
 * Validates if a value is not null or undefined
 * @param {*} value - Value to check
 * @returns {boolean} True if value exists
 */
export const isValid = (value) => {
  return value !== null && value !== undefined;
};

/**
 * Validates if a string is not empty
 * @param {string} str - String to check
 * @returns {boolean} True if string has content
 */
export const isNotEmpty = (str) => {
  return isValid(str) && str.trim().length > 0;
};

/**
 * Validates if coordinates are valid
 * @param {number} latitude - Latitude coordinate
 * @param {number} longitude - Longitude coordinate
 * @returns {boolean} True if coordinates are valid
 */
export const areValidCoordinates = (latitude, longitude) => {
  return (
    isValid(latitude) &&
    isValid(longitude) &&
    latitude >= -90 &&
    latitude <= 90 &&
    longitude >= -180 &&
    longitude <= 180
  );
};

/**
 * Validates environment variables
 * @param {string} varName - Variable name
 * @param {*} value - Variable value
 * @throws {Error} If variable is not set
 */
export const validateEnvVar = (varName, value) => {
  if (!isNotEmpty(value)) {
    throw new Error(
      `Environment variable ${varName} is not set. Please check your configuration.`
    );
  }
};
