/**
 * Custom hook for managing user location
 */
import { useState, useEffect } from 'react';
import * as Location from 'expo-location';
import { useDispatch } from 'react-redux';
import { setLocationCoords } from '../features/locationCoord';
import { ERROR_MESSAGES } from '../constants/API';

/**
 * Hook to request location permission and get user's current location
 * @returns {Object} Location state and error message
 */
export const useUserLocation = () => {
  const dispatch = useDispatch();
  const [location, setLocation] = useState(null);
  const [errorMsg, setErrorMsg] = useState('');
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    requestLocationPermission();
  }, []);

  const requestLocationPermission = async () => {
    try {
      setIsLoading(true);

      // Request location permission
      const { status } = await Location.requestForegroundPermissionsAsync();

      if (status !== 'granted') {
        setErrorMsg(ERROR_MESSAGES.LOCATION_PERMISSION_DENIED);
        setIsLoading(false);
        return;
      }

      // Get current location
      const currentLocation = await Location.getCurrentPositionAsync({});

      if (currentLocation && currentLocation.coords) {
        setLocation(currentLocation.coords);

        // Update Redux store
        dispatch(
          setLocationCoords({
            latitude: currentLocation.coords.latitude,
            longitude: currentLocation.coords.longitude,
          })
        );
      }

      setIsLoading(false);
    } catch (error) {
      console.error('Error getting location:', error);
      setErrorMsg(ERROR_MESSAGES.LOCATION_PERMISSION_DENIED);
      setIsLoading(false);
    }
  };

  return {
    location,
    errorMsg,
    isLoading,
    requestLocationPermission,
  };
};
