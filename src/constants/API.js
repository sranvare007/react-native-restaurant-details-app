/**
 * API-related constants
 */

// API Endpoints
export const API_ENDPOINTS = {
  SEARCH: 'businesses/search',
  RESTAURANT_DETAILS: 'businesses',
};

// API Parameters
export const API_PARAMS = {
  DEFAULT_LIMIT: 50,
  DEFAULT_SORT_BY: 'best_match',
};

// Error Messages
export const ERROR_MESSAGES = {
  LOCATION_PERMISSION_DENIED: 'Permission to access location was denied',
  NETWORK_ERROR: 'Network error. Please check your connection.',
  API_ERROR: 'Failed to fetch data. Please try again.',
  NO_RESTAURANTS: 'No restaurants found in this area.',
};
