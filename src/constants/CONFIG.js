/**
 * Application configuration constants
 */

// Pagination
export const PAGINATION_LIMIT = 10;

// Search Terms
export const SEARCH_TERMS = {
  DELIVERY: 'delivery',
  RESTAURANT_RESERVATION: 'restaurant_reservation',
};

// Rating Thresholds
export const RATING = {
  GOOD_THRESHOLD: 4.0,
};

// Days of Week
export const DAYS_OF_WEEK = [
  'Sunday',
  'Monday',
  'Tuesday',
  'Wednesday',
  'Thursday',
  'Friday',
  'Saturday',
];

// Map URL Templates
export const MAP_URLS = {
  IOS: (lat, lng, label) =>
    `maps://app?daddr=${lat},${lng}&q=${encodeURIComponent(label)}`,
  ANDROID: (lat, lng, label) =>
    `geo:0,0?q=${lat},${lng}(${encodeURIComponent(label)})`,
};
