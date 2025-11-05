import {
  View,
  Text,
  FlatList,
  TouchableOpacity,
  ActivityIndicator,
  StyleSheet,
} from 'react-native';
import React, { useState, useCallback } from 'react';
import PropTypes from 'prop-types';
import { TYPOGRAPHY } from '../constants/TYPOGRAPHY';
import { COLORS } from '../constants/COLORS';
import RestaurantCard from './RestaurantCard';

/**
 * Restaurant cards list with pagination
 * @param {number} totalCount - Total number of restaurants available
 * @param {Function} getRestaurantDetails - Function to load more restaurants
 * @param {Array} restaurantsList - Array of restaurant objects to display
 * @param {Function} onCardPress - Callback when a restaurant card is pressed
 */
export default function RestaurantCardList({
  totalCount,
  getRestaurantDetails,
  restaurantsList,
  onCardPress,
}) {
  const [isLoading, setIsLoading] = useState(false);

  const handleLoadMore = useCallback(async () => {
    setIsLoading(true);
    await getRestaurantDetails();
    setIsLoading(false);
  }, [getRestaurantDetails]);

  const renderShowMore = () => {
    if (restaurantsList.length >= totalCount) {
      return null;
    }

    if (isLoading) {
      return <ActivityIndicator size="small" color={COLORS.PRIMARY} />;
    }

    return (
      <TouchableOpacity
        onPress={handleLoadMore}
        style={styles.showMoreContainer}
      >
        <Text style={styles.showMoreText}>Show More</Text>
      </TouchableOpacity>
    );
  };

  const renderRestaurantCard = useCallback(
    ({ item }) => (
      <RestaurantCard
        id={item.id}
        name={item.name}
        imageUrl={item.image_url}
        categories={item.categories}
        is_closed={item.is_closed}
        rating={item.rating}
        onPress={onCardPress}
      />
    ),
    [onCardPress]
  );

  return (
    <FlatList
      data={restaurantsList}
      renderItem={renderRestaurantCard}
      ListFooterComponent={renderShowMore}
      keyExtractor={(item) => item.id}
      showsVerticalScrollIndicator={false}
    />
  );
}

RestaurantCardList.propTypes = {
  totalCount: PropTypes.number,
  getRestaurantDetails: PropTypes.func.isRequired,
  restaurantsList: PropTypes.arrayOf(PropTypes.object).isRequired,
  onCardPress: PropTypes.func.isRequired,
};

const styles = StyleSheet.create({
  showMoreContainer: {
    flexDirection: 'column',
    alignItems: 'center',
    marginVertical: 10,
  },
  showMoreText: {
    fontFamily: TYPOGRAPHY.RAJDHANI_BOLD,
    fontSize: 18,
    color: COLORS.BLACK,
  },
});
