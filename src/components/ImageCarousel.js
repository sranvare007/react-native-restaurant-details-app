import {
  Dimensions,
  Image,
  TouchableOpacity,
  View,
  StyleSheet,
} from 'react-native';
import React, { useRef, useState } from 'react';
import PropTypes from 'prop-types';
import Carousel, { Pagination } from 'react-native-snap-carousel';
import Icon from 'react-native-vector-icons/FontAwesome5';
import { COLORS } from '../constants/COLORS';

const SCREEN_WIDTH = Dimensions.get('screen').width;
const CAROUSEL_HEIGHT = 200;

/**
 * Image carousel component with navigation controls and pagination
 * @param {Array} imagesList - Array of image URLs to display
 */
export default function ImageCarousel({ imagesList = [] }) {
  const [activeIndex, setActiveIndex] = useState(0);
  const carouselRef = useRef(null);

  const renderItem = ({ item, index }) => {
    return (
      <Image
        key={index}
        source={{ uri: item }}
        style={styles.image}
        resizeMode="cover"
      />
    );
  };

  const handlePrevPress = () => {
    carouselRef?.current?.snapToPrev();
  };

  const handleNextPress = () => {
    carouselRef?.current?.snapToNext();
  };

  const handleSnapToItem = (index) => {
    setActiveIndex(index);
  };

  if (!imagesList || imagesList.length === 0) {
    return null;
  }

  return (
    <View style={styles.container}>
      <Carousel
        data={imagesList}
        renderItem={renderItem}
        sliderWidth={SCREEN_WIDTH}
        sliderHeight={CAROUSEL_HEIGHT}
        itemWidth={SCREEN_WIDTH}
        itemHeight={CAROUSEL_HEIGHT}
        ref={carouselRef}
        onSnapToItem={handleSnapToItem}
        autoplay={true}
        enableMomentum={false}
        autoplayDelay={0}
        autoplayInterval={2000}
        loop={true}
      />

      {/* Previous Button */}
      <TouchableOpacity
        style={[styles.navigationButton, styles.leftButton]}
        onPress={handlePrevPress}
        activeOpacity={0.7}
      >
        <Icon name="chevron-left" size={20} color={COLORS.WHITE} />
      </TouchableOpacity>

      {/* Next Button */}
      <TouchableOpacity
        style={[styles.navigationButton, styles.rightButton]}
        onPress={handleNextPress}
        activeOpacity={0.7}
      >
        <Icon name="chevron-right" size={20} color={COLORS.WHITE} />
      </TouchableOpacity>

      {/* Pagination Dots */}
      <Pagination
        containerStyle={styles.paginationContainer}
        dotsLength={imagesList.length}
        activeDotIndex={activeIndex}
        dotStyle={styles.paginationDot}
        inactiveDotOpacity={0.4}
        inactiveDotScale={0.8}
      />
    </View>
  );
}

ImageCarousel.propTypes = {
  imagesList: PropTypes.arrayOf(PropTypes.string),
};

const styles = StyleSheet.create({
  container: {
    position: 'relative',
    flexDirection: 'column',
    alignItems: 'center',
    justifyContent: 'center',
  },
  image: {
    width: '100%',
    height: CAROUSEL_HEIGHT,
  },
  navigationButton: {
    height: 40,
    width: 40,
    borderRadius: 20,
    backgroundColor: COLORS.BLACK,
    opacity: 0.6,
    position: 'absolute',
    justifyContent: 'center',
    alignItems: 'center',
  },
  leftButton: {
    left: 20,
  },
  rightButton: {
    right: 20,
  },
  paginationContainer: {
    position: 'absolute',
    top: '100%',
    width: '100%',
    backgroundColor: COLORS.WHITE,
    paddingVertical: 15,
  },
  paginationDot: {
    backgroundColor: COLORS.BLACK,
    height: 10,
    width: 10,
    borderRadius: 5,
  },
});
