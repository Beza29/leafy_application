import { StyleSheet } from 'react-native';
import { colors, radius } from '../../constants/theme';

export default StyleSheet.create({
  circle: {
    width: 48,
    height: 48,
    borderRadius: radius.pill,
    alignItems: 'center',
    justifyContent: 'center',
  },
  circleActive: {
    backgroundColor: colors.primary,
  },
  badge: {
    position: 'absolute',
    top: 8,
    right: 8,
  },
});
