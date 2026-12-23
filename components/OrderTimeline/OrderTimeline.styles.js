import { StyleSheet } from 'react-native';
import { colors, fontSize, spacing } from '../../constants/theme';

export default StyleSheet.create({
  row: {
    flexDirection: 'row',
    gap: spacing.md,
  },
  rail: {
    alignItems: 'center',
  },
  dot: {
    width: 24,
    height: 24,
    borderRadius: 12,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: colors.dotInactive,
  },
  dotReached: {
    backgroundColor: colors.primary,
  },
  line: {
    width: 3,
    height: 28,
    backgroundColor: colors.dotInactive,
  },
  lineReached: {
    backgroundColor: colors.primary,
  },
  label: {
    fontSize: fontSize.body,
    fontWeight: '600',
    color: colors.placeholder,
  },
  labelReached: {
    fontWeight: '800',
    color: colors.textPrimary,
  },
});
