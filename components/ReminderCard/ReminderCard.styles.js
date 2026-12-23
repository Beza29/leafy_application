import { StyleSheet } from 'react-native';
import {
  colors,
  fontSize,
  radius,
  shadow,
  spacing,
} from '../../constants/theme';

export default StyleSheet.create({
  card: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.md,
    padding: spacing.lg,
    borderRadius: radius.lg,
    backgroundColor: colors.surface,
    ...shadow.card,
  },
  iconTile: {
    width: 44,
    height: 44,
    borderRadius: 14,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: colors.primarySoft,
  },
  info: {
    flex: 1,
    gap: 2,
  },
  name: {
    fontSize: fontSize.body,
    fontWeight: '800',
    color: colors.textPrimary,
  },
  detail: {
    fontSize: fontSize.small,
    color: colors.textSecondary,
  },
  next: {
    fontSize: fontSize.small,
    fontWeight: '700',
    color: colors.primary,
  },
  paused: {
    color: colors.placeholder,
  },
  actions: {
    alignItems: 'center',
    gap: spacing.sm,
  },
});
