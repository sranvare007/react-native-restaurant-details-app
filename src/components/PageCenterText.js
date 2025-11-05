import { View, Text, StyleSheet } from 'react-native';
import React from 'react';
import PropTypes from 'prop-types';
import { TYPOGRAPHY } from '../constants/TYPOGRAPHY';
import { COLORS } from '../constants/COLORS';

/**
 * Displays centered text on the page
 * @param {string} text - Text to display
 */
export default function PageCenterText({ text }) {
  return (
    <View style={styles.container}>
      <Text style={styles.text}>{text}</Text>
    </View>
  );
}

PageCenterText.propTypes = {
  text: PropTypes.string.isRequired,
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  text: {
    fontFamily: TYPOGRAPHY.RAJDHANI_BOLD,
    fontSize: 22,
    color: COLORS.BLACK,
  },
});
