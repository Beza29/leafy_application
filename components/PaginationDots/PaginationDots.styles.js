import { StyleSheet } from 'react-native';
import { colors, radius, spacing } from '../../constants/theme';

export default StyleSheet.create({
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.sm,
  },
  dot: {
    width: 8,
    height: 8,
    borderRadius: radius.pill,
    backgroundColor: colors.dotInactive,
  },
  dotActive: {
    width: 24,
    backgroundColor: colors.primary,
  },
});
