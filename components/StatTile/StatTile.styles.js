import { StyleSheet } from 'react-native';
import {
  colors,
  fontSize,
  radius,
  shadow,
  spacing,
} from '../../constants/theme';

export default StyleSheet.create({
  tile: {
    flex: 1,
    alignItems: 'center',
    gap: spacing.xs,
    paddingVertical: spacing.lg,
    borderRadius: radius.md,
    backgroundColor: colors.surface,
    ...shadow.card,
  },
  value: {
    fontSize: fontSize.heading,
    fontWeight: '800',
    color: colors.textPrimary,
  },
  label: {
    fontSize: fontSize.caption,
    color: colors.textSecondary,
  },
});
