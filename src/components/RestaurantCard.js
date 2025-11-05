import { View, Text, Image, StyleSheet, TouchableOpacity } from 'react-native';
import React, { useMemo, useState } from 'react';
import PropTypes from 'prop-types';
import Icon from 'react-native-vector-icons/FontAwesome';
import { TYPOGRAPHY } from '../constants/TYPOGRAPHY';
import { COLORS } from '../constants/COLORS';
import { RATING } from '../constants/CONFIG';
import { formatCategories } from '../utils/formatters';

/**
 * Restaurant card component displaying basic restaurant information
 * @param {string} id - Restaurant ID
 * @param {string} imageUrl - Restaurant image URL
 * @param {string} name - Restaurant name
 * @param {Array} categories - Array of category objects
 * @param {number} rating - Restaurant rating
 * @param {boolean} is_closed - Whether restaurant is currently closed
 * @param {Function} onPress - Callback when card is pressed
 */
export default function RestaurantCard({
  id,
  imageUrl,
  name,
  categories = [],
  rating,
  is_closed,
  onPress,
}) {
  const [isFav, setIsFav] = useState(false);

  // Format categories using useMemo to avoid recalculation on every render
  const categoriesString = useMemo(
    () => formatCategories(categories),
    [categories]
  );

  const numericRating = parseFloat(rating);
  const isGoodRating = numericRating >= RATING.GOOD_THRESHOLD;

  const handleCardPress = () => {
    if (onPress) {
      onPress(id);
    }
  };

  const handleFavPress = () => {
    setIsFav(!isFav);
  };

  return (
    <TouchableOpacity style={styles.cardStyle} onPress={handleCardPress}>
      <Image source={{ uri: imageUrl }} style={styles.imageStyle} />

      {/* Favorite Button */}
      <TouchableOpacity onPress={handleFavPress} style={styles.favButton}>
        <Icon
          name={isFav ? 'heart' : 'heart-o'}
          size={20}
          color={COLORS.ERROR}
        />
      </TouchableOpacity>

      <View style={styles.infoContainer}>
        <View style={styles.nameRatingContainer}>
          <Text style={styles.nameText} numberOfLines={1}>
            {name}
          </Text>
          <View
            style={[
              styles.ratingContainer,
              {
                backgroundColor: isGoodRating
                  ? COLORS.RATING_GOOD
                  : COLORS.RATING_POOR,
              },
            ]}
          >
            <Text style={styles.ratingText}>{numericRating.toFixed(1)}</Text>
            <Icon name="star" size={14} color={COLORS.WHITE} />
          </View>
        </View>

        <Text style={styles.categoriesText} numberOfLines={1}>
          {categoriesString}
        </Text>

        {is_closed && <Text style={styles.closedText}>Currently Closed</Text>}
      </View>
    </TouchableOpacity>
  );
}

RestaurantCard.propTypes = {
  id: PropTypes.string.isRequired,
  imageUrl: PropTypes.string.isRequired,
  name: PropTypes.string.isRequired,
  categories: PropTypes.arrayOf(
    PropTypes.shape({
      title: PropTypes.string.isRequired,
    })
  ),
  rating: PropTypes.oneOfType([PropTypes.number, PropTypes.string]).isRequired,
  is_closed: PropTypes.bool,
  onPress: PropTypes.func.isRequired,
};

const styles = StyleSheet.create({
  cardStyle: {
    flexDirection: 'column',
    backgroundColor: COLORS.WHITE,
    height: 250,
    borderRadius: 6,
    shadowColor: COLORS.BLACK,
    shadowOffset: { width: -1, height: -2 },
    shadowOpacity: 0.2,
    shadowRadius: 6,
    elevation: 8,
    overflow: 'hidden',
    marginVertical: 9,
    marginHorizontal: 14,
  },
  imageStyle: {
    height: 180,
    width: '100%',
  },
  favButton: {
    position: 'absolute',
    top: 10,
    right: 10,
    height: 35,
    width: 35,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: COLORS.WHITE,
    borderRadius: 20,
    elevation: 3,
    shadowColor: COLORS.BLACK,
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.2,
    shadowRadius: 2,
  },
  infoContainer: {
    flexDirection: 'column',
    paddingHorizontal: 8,
    paddingVertical: 4,
    position: 'relative',
  },
  nameRatingContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  nameText: {
    fontFamily: TYPOGRAPHY.RAJDHANI_BOLD,
    fontSize: 20,
    color: COLORS.BLACK,
    flex: 1,
    marginRight: 8,
  },
  ratingContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 6,
    paddingVertical: 3,
    borderRadius: 4,
  },
  ratingText: {
    fontFamily: TYPOGRAPHY.RAJDHANI_SEMIBOLD,
    fontSize: 14,
    color: COLORS.WHITE,
    marginRight: 3,
  },
  categoriesText: {
    fontFamily: TYPOGRAPHY.RAJDHANI_MEDIUM,
    fontSize: 14,
    color: COLORS.DARK_GRAY,
  },
  closedText: {
    fontFamily: TYPOGRAPHY.RAJDHANI_MEDIUM,
    fontSize: 14,
    color: COLORS.ERROR,
    marginTop: 2,
  },
});
