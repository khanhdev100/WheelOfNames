import { Dimensions } from 'react-native';

const { width, height } = Dimensions.get('window');
export const WHEEL_SIZE = Math.min(width, height) * 0.7;
export const RADIUS = WHEEL_SIZE / 2;