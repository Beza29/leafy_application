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
    paddingVertical: spacing.md,
    paddingHorizontal: spacing.sm,
    borderRadius: radius.md,
    backgroundColor: colors.surface,
    ...shadow.card,
  },
  iconTile: {
    width: 40,
    height: 40,
    borderRadius: 12,
    alignItems: 'center',
    justifyContent: 'center',
  },
  label: {
    fontSize: fontSize.caption,
    color: colors.textSecondary,
  },
  value: {
    fontSize: fontSize.small,
    fontWeight: '700',
    textAlign: 'center',
    color: colors.textPrimary,
  },
});
