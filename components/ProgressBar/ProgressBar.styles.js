import { StyleSheet } from 'react-native';
import { colors, radius } from '../../constants/theme';

export default StyleSheet.create({
  track: {
    height: 8,
    borderRadius: radius.pill,
    overflow: 'hidden',
    backgroundColor: colors.dotInactive,
  },
  fill: {
    height: '100%',
    borderRadius: radius.pill,
    backgroundColor: colors.primary,
  },
});
