import { ActivityIndicator } from 'react-native';
import React from 'react';
import { COLORS } from '../constants/COLORS';

/**
 * Common loading spinner component
 */
export default function CommonLoader() {
  return <ActivityIndicator size="large" color={COLORS.PRIMARY} />;
}
