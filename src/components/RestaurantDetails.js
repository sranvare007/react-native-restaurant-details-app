import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  Platform,
} from 'react-native';
import React from 'react';
import PropTypes from 'prop-types';
import * as Linking from 'expo-linking';
import Icon from 'react-native-vector-icons/FontAwesome';
import MaterialIcon from 'react-native-vector-icons/MaterialIcons';
import LoadingComponent from './LoadingComponent';
import ImageCarousel from './ImageCarousel';
import ErrorComponent from './ErrorComponent';
import { useRestaurantDetails } from '../hooks/useRestaurantDetails';
import { TYPOGRAPHY } from '../constants/TYPOGRAPHY';
import { COLORS } from '../constants/COLORS';
import { DAYS_OF_WEEK, RATING } from '../constants/CONFIG';

/**
 * Unified restaurant details component
 * Displays detailed information about a restaurant including:
 * - Images carousel
 * - Categories and rating
 * - Operating hours
 * - Location with map link
 */
export default function RestaurantDetails({ route }) {
  const restaurantId = route.params?.id;
  const { restaurantDetails, timingDetails, isLoading, error } =
    useRestaurantDetails(restaurantId);

  const openMapsLocation = () => {
    if (!restaurantDetails?.coordinates) return;

    const { latitude, longitude } = restaurantDetails.coordinates;
    const label = restaurantDetails.name;

    const url = Platform.select({
      ios: `maps:0,0?q=${label}@${latitude},${longitude}`,
      android: `geo:0,0?q=${latitude},${longitude}(${label})`,
    });

    Linking.openURL(url);
  };

  if (isLoading) {
    return <LoadingComponent />;
  }

  if (error || !restaurantDetails) {
    return <ErrorComponent />;
  }

  const rating = parseFloat(restaurantDetails.rating);
  const isGoodRating = rating >= RATING.GOOD_THRESHOLD;

  return (
    <ScrollView>
      <View style={styles.container}>
        <Text style={styles.restaurantName}>{restaurantDetails.name}</Text>

        <ImageCarousel imagesList={restaurantDetails.photos} />

        <View style={styles.infoContainer}>
          <View style={styles.categoryRatingContainer}>
            {/* Categories Section */}
            <View style={styles.categoriesContainer}>
              <Text style={styles.categoriesText}>Categories:</Text>
              {restaurantDetails.categories.map((item, index) => (
                <Text style={styles.categoryValueText} key={index}>
                  ⬩ {item.title}
                </Text>
              ))}
            </View>

            {/* Rating Section */}
            <View style={styles.ratingContainer}>
              <View
                style={[
                  styles.ratingTopContainer,
                  {
                    backgroundColor: isGoodRating
                      ? COLORS.RATING_GOOD
                      : COLORS.RATING_POOR,
                  },
                ]}
              >
                <Text style={styles.ratingText}>{rating.toFixed(1)}</Text>
                <Icon name="star" size={14} color={COLORS.WHITE} />
              </View>
              <View style={styles.reviewContainer}>
                <Text style={styles.reviewValue}>
                  {restaurantDetails.review_count}
                </Text>
                <Text style={styles.reviewText}>Reviews</Text>
              </View>
            </View>
          </View>
        </View>

        {/* Operating Hours Table */}
        <View style={styles.tableHeaderContainer}>
          <Text style={styles.headerText1}>Day</Text>
          <View style={styles.tableHeaderDivider} />
          <Text style={styles.headerText2}>Timings</Text>
        </View>

        <View style={styles.tableDataContainer}>
          {timingDetails.map((timing, index) => (
            <View style={styles.rowContainer} key={index}>
              <Text style={styles.tableData1}>{DAYS_OF_WEEK[index]}</Text>
              <Text style={styles.tableData2}>{timing || 'Closed'}</Text>
            </View>
          ))}

          {/* Location Section */}
          <TouchableOpacity
            onPress={openMapsLocation}
            style={styles.locationContainer}
          >
            <MaterialIcon
              name="location-pin"
              size={30}
              color={COLORS.BLACK}
            />
            <Text style={styles.addressText}>
              {restaurantDetails.location?.display_address?.join(', ')}
            </Text>
          </TouchableOpacity>
        </View>
      </View>
    </ScrollView>
  );
}

RestaurantDetails.propTypes = {
  route: PropTypes.shape({
    params: PropTypes.shape({
      id: PropTypes.string.isRequired,
    }).isRequired,
  }).isRequired,
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'flex-start',
  },
  restaurantName: {
    fontFamily: TYPOGRAPHY.RAJDHANI_BOLD,
    fontSize: 28,
    color: COLORS.BLACK,
    textAlign: 'center',
    marginVertical: 20,
  },
  infoContainer: {
    flexDirection: 'column',
    marginHorizontal: 20,
    marginTop: 50,
  },
  categoryRatingContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  categoriesContainer: {
    flexDirection: 'column',
  },
  categoriesText: {
    fontFamily: TYPOGRAPHY.RAJDHANI_SEMIBOLD,
    fontSize: 18,
  },
  categoryValueText: {
    fontFamily: TYPOGRAPHY.RAJDHANI_MEDIUM,
    fontSize: 16,
  },
  ratingContainer: {
    flexDirection: 'column',
    alignItems: 'center',
    borderWidth: 0.2,
    borderColor: COLORS.BLACK,
    borderRadius: 6,
  },
  ratingTopContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 14,
    paddingVertical: 8,
    borderTopLeftRadius: 8,
    borderTopRightRadius: 8,
  },
  ratingText: {
    fontFamily: TYPOGRAPHY.RAJDHANI_BOLD,
    fontSize: 20,
    color: COLORS.WHITE,
    marginRight: 3,
  },
  reviewContainer: {
    paddingVertical: 2,
    flexDirection: 'column',
    alignItems: 'center',
  },
  reviewValue: {
    fontFamily: TYPOGRAPHY.RAJDHANI_MEDIUM,
    color: COLORS.BLACK,
  },
  reviewText: {
    fontFamily: TYPOGRAPHY.RAJDHANI_MEDIUM,
    color: COLORS.BLACK,
  },
  tableHeaderContainer: {
    flexDirection: 'row',
    marginTop: 30,
    backgroundColor: COLORS.LIGHT_GRAY,
    paddingVertical: 4,
  },
  headerText1: {
    fontFamily: TYPOGRAPHY.RAJDHANI_BOLD,
    fontSize: 22,
    color: COLORS.BLACK,
    flex: 0.4,
    textAlign: 'center',
  },
  tableHeaderDivider: {
    height: 30,
    width: 1,
    backgroundColor: COLORS.MEDIUM_GRAY,
  },
  headerText2: {
    fontFamily: TYPOGRAPHY.RAJDHANI_BOLD,
    fontSize: 22,
    color: COLORS.BLACK,
    flex: 0.6,
    textAlign: 'center',
  },
  tableDataContainer: {
    flexDirection: 'column',
  },
  rowContainer: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  tableData1: {
    fontFamily: TYPOGRAPHY.RAJDHANI_MEDIUM,
    fontSize: 16,
    color: COLORS.BLACK,
    flex: 0.4,
    textAlign: 'center',
  },
  tableData2: {
    fontFamily: TYPOGRAPHY.RAJDHANI_MEDIUM,
    fontSize: 16,
    color: COLORS.BLACK,
    flex: 0.6,
    textAlign: 'center',
  },
  locationContainer: {
    flexDirection: 'column',
    alignItems: 'center',
    marginTop: 40,
  },
  addressText: {
    fontFamily: TYPOGRAPHY.RAJDHANI_SEMIBOLD,
    fontSize: 16,
    marginTop: 8,
  },
});
