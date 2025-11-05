/**
 * Custom hook for fetching and managing restaurant lists with pagination
 */
import { useState, useCallback } from 'react';
import { NetworkManager } from '../network/networkManager';
import { PAGINATION_LIMIT } from '../constants/CONFIG';

/**
 * Hook to fetch and manage restaurant lists with pagination
 * @param {string} searchTerm - Search term for filtering restaurants
 * @returns {Object} Restaurants list, loading state, pagination, and error
 */
export const useRestaurantsList = (searchTerm) => {
  const [restaurants, setRestaurants] = useState([]);
  const [totalCount, setTotalCount] = useState(null);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState(null);
  const [currentOffset, setCurrentOffset] = useState(0);

  /**
   * Fetches restaurants from the API
   * @param {number} longitude - User's longitude
   * @param {number} latitude - User's latitude
   * @param {boolean} append - Whether to append to existing list or replace
   */
  const fetchRestaurants = useCallback(
    async (longitude, latitude, append = false) => {
      try {
        setIsLoading(true);
        setError(null);

        const offset = append ? currentOffset : 0;

        const response = await NetworkManager.getRestaurantDetails({
          long: longitude,
          lat: latitude,
          searchTerm,
          offset,
        });

        if (response && response.businesses) {
          if (append) {
            setRestaurants((prev) => [...prev, ...response.businesses]);
          } else {
            setRestaurants(response.businesses);
          }

          setTotalCount(response.total);
          setCurrentOffset(offset + PAGINATION_LIMIT);
        }

        setIsLoading(false);
      } catch (error) {
        console.error('Error fetching restaurants:', error);
        setError(error);
        setIsLoading(false);
      }
    },
    [searchTerm, currentOffset]
  );

  /**
   * Loads more restaurants (pagination)
   */
  const loadMore = useCallback(
    (longitude, latitude) => {
      if (!isLoading && restaurants.length < totalCount) {
        fetchRestaurants(longitude, latitude, true);
      }
    },
    [isLoading, restaurants.length, totalCount, fetchRestaurants]
  );

  /**
   * Resets the list
   */
  const reset = useCallback(() => {
    setRestaurants([]);
    setTotalCount(null);
    setCurrentOffset(0);
    setError(null);
  }, []);

  return {
    restaurants,
    totalCount,
    isLoading,
    error,
    fetchRestaurants,
    loadMore,
    reset,
    hasMore: totalCount !== null && restaurants.length < totalCount,
  };
};
