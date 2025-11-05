/**
 * Time formatting utilities for restaurant hours
 */

/**
 * Formats a time string from HHMM to HH:MM
 * @param {string} hhmm - Time in HHMM format (e.g., "0900", "1730")
 * @returns {string} Time in HH:MM format (e.g., "09:00", "17:30")
 */
export const formatTime = (hhmm) => {
  if (!hhmm || hhmm.length !== 4) {
    return '';
  }
  return `${hhmm.slice(0, 2)}:${hhmm.slice(2, 4)}`;
};

/**
 * Formats a time range from start and end times
 * @param {string} start - Start time in HHMM format
 * @param {string} end - End time in HHMM format
 * @returns {string} Formatted time range (e.g., "09:00 - 17:30")
 */
export const formatTimeRange = (start, end) => {
  return `${formatTime(start)} - ${formatTime(end)}`;
};

/**
 * Formats restaurant hours data into a readable array
 * @param {Array} hoursData - Array of hours objects from Yelp API
 * @returns {Array<string>} Array of formatted hour strings, indexed by day (0 = Sunday)
 */
export const formatRestaurantHours = (hoursData) => {
  if (!hoursData || !hoursData[0] || !hoursData[0].open) {
    return Array(7).fill('');
  }

  const formattedHours = Array(7).fill('');

  hoursData[0].open.forEach((item) => {
    const timeString = formatTimeRange(item.start, item.end);

    // Handle multiple time ranges for the same day (e.g., lunch and dinner hours)
    if (formattedHours[item.day] !== '') {
      formattedHours[item.day] = `${formattedHours[item.day]} / ${timeString}`;
    } else {
      formattedHours[item.day] = timeString;
    }
  });

  return formattedHours;
};
