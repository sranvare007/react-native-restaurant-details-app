import { SafeAreaView, StyleSheet } from 'react-native';
import React, { useEffect, useCallback } from 'react';
import PropTypes from 'prop-types';
import { NetworkManager } from '../network/networkManager';
import { useDispatch, useSelector } from 'react-redux';
import { setDineInRestaurantsList } from '../features/dineInRestaurantList';
import RestaurantCardList from './RestaurantCardsList';
import LoadingComponent from './LoadingComponent';
import PageCenterText from './PageCenterText';
import { PAGINATION_LIMIT, SEARCH_TERMS } from '../constants/CONFIG';
import { ERROR_MESSAGES } from '../constants/API';
import { areValidCoordinates } from '../utils/validation';

/**
 * Dining screen component
 * Displays a list of restaurants that offer reservation/dine-in service
 */
export default function Dining({ navigation }) {
  const dispatch = useDispatch();

  const locationCoords = useSelector((state) => state.locationCoords);
  const restaurantsList = useSelector(
    (state) => state.dineInRestaurantsList.restaurantsList
  );
  const totalCount = useSelector(
    (state) => state.dineInRestaurantsList.totalCount
  );

  const isLoading =
    totalCount === null &&
    areValidCoordinates(locationCoords.latitude, locationCoords.longitude);

  useEffect(() => {
    // Fetch initial restaurants when location is available
    if (
      totalCount === null &&
      areValidCoordinates(locationCoords.latitude, locationCoords.longitude)
    ) {
      fetchRestaurants();
    }
  }, [locationCoords, totalCount]);

  const fetchRestaurants = async () => {
    try {
      const response = await NetworkManager.getRestaurantsList({
        term: SEARCH_TERMS.RESTAURANT_RESERVATION,
        longitude: locationCoords.longitude,
        latitude: locationCoords.latitude,
        limit: PAGINATION_LIMIT,
        offset: restaurantsList.length,
      });

      if (response && response.businesses) {
        dispatch(
          setDineInRestaurantsList({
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
    await fetchRestaurants();
  }, [restaurantsList.length, locationCoords]);

  const handleCardPress = useCallback(
    (restaurantId) => {
      navigation.navigate('RestaurantDetails', { id: restaurantId });
    },
    [navigation]
  );

  if (isLoading) {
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

Dining.propTypes = {
  navigation: PropTypes.object.isRequired,
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    flexDirection: 'column',
  },
});
