import { SafeAreaView, StyleSheet } from 'react-native';
import React, { useEffect, useCallback } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import PropTypes from 'prop-types';
import { setRestaurantsList } from '../features/restaurantList';
import { NetworkManager } from '../network/networkManager';
import RestaurantCardList from './RestaurantCardsList';
import ErrorComponent from './ErrorComponent';
import LoadingComponent from './LoadingComponent';
import PageCenterText from './PageCenterText';
import { useUserLocation } from '../hooks/useUserLocation';
import { PAGINATION_LIMIT, SEARCH_TERMS } from '../constants/CONFIG';
import { ERROR_MESSAGES } from '../constants/API';

/**
 * Delivery screen component
 * Displays a list of restaurants that offer delivery service
 */
export default function Delivery({ navigation }) {
  const { location, errorMsg, isLoading: locationLoading } = useUserLocation();
  const dispatch = useDispatch();

  const restaurantsList = useSelector(
    (state) => state.restaurantsList.restaurantsList
  );
  const totalCount = useSelector((state) => state.restaurantsList.totalCount);

  const isInitialLoading = locationLoading || (totalCount === null && !errorMsg);

  useEffect(() => {
    // Fetch initial restaurants when location is available
    if (location && totalCount === null) {
      fetchRestaurants(location.longitude, location.latitude);
    }
  }, [location, totalCount]);

  const fetchRestaurants = async (longitude, latitude) => {
    try {
      const response = await NetworkManager.getRestaurantsList({
        term: SEARCH_TERMS.DELIVERY,
        longitude,
        latitude,
        limit: PAGINATION_LIMIT,
        offset: restaurantsList.length,
      });

      if (response && response.businesses) {
        dispatch(
          setRestaurantsList({
            restaurantsList: response.businesses,
            totalCount: response.total,
          })
        );
      }
    } catch (error) {
      console.error('Error fetching restaurants:', error);
    }
  };

  const handleLoadMore = useCallback(async () => {
    if (location) {
      await fetchRestaurants(location.longitude, location.latitude);
    }
  }, [location, restaurantsList.length]);

  const handleCardPress = useCallback(
    (restaurantId) => {
      navigation.navigate('RestaurantDetails', { id: restaurantId });
    },
    [navigation]
  );

  if (errorMsg) {
    return <ErrorComponent />;
  }

  if (isInitialLoading) {
    return <LoadingComponent />;
  }

  if (restaurantsList.length === 0) {
    return <PageCenterText text={ERROR_MESSAGES.NO_RESTAURANTS} />;
  }

  return (
    <SafeAreaView style={styles.container}>
      <RestaurantCardList
        totalCount={totalCount}
        getRestaurantDetails={handleLoadMore}
        restaurantsList={restaurantsList}
        onCardPress={handleCardPress}
      />
    </SafeAreaView>
  );
}

Delivery.propTypes = {
  navigation: PropTypes.object.isRequired,
};

const styles = StyleSheet.create({
  container: { flex: 1, flexDirection: "column" },
});
