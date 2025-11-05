/**
 * Custom hook for fetching restaurant details
 */
import { useState, useEffect } from 'react';
import { NetworkManager } from '../network/networkManager';
import { formatRestaurantHours } from '../utils/timeFormatter';

/**
 * Hook to fetch and format restaurant details by ID
 * @param {string} restaurantId - The restaurant ID to fetch
 * @returns {Object} Restaurant details, loading state, and error
 */
export const useRestaurantDetails = (restaurantId) => {
  const [restaurantDetails, setRestaurantDetails] = useState(null);
  const [timingDetails, setTimingDetails] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    if (restaurantId) {
      fetchRestaurantDetails();
    }
  }, [restaurantId]);

  const fetchRestaurantDetails = async () => {
    try {
      setIsLoading(true);
      setError(null);

      const details = await NetworkManager.getRestaurantById({
        id: restaurantId,
      });

      if (details) {
        setRestaurantDetails(details);

        // Format timing details if hours are available
        if (details.hours && details.hours.length > 0) {
          const formattedHours = formatRestaurantHours(details.hours);
          setTimingDetails(formattedHours);
        }
      }

      setIsLoading(false);
    } catch (error) {
      console.error('Error fetching restaurant details:', error);
      setError(error);
      setIsLoading(false);
    }
  };

  return {
    restaurantDetails,
    timingDetails,
    isLoading,
    error,
    refetch: fetchRestaurantDetails,
  };
};
