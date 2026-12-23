import { StyleSheet } from 'react-native';
import {
  colors,
  fontSize,
  layout,
  radius,
  shadow,
  spacing,
} from '../../constants/theme';

export default StyleSheet.create({
  content: {
    gap: spacing.lg,
    paddingBottom: layout.tabBarSpace,
  },
  title: {
    paddingVertical: spacing.sm,
    fontSize: fontSize.title,
    fontWeight: '800',
    color: colors.textPrimary,
  },
  empty: {
    alignItems: 'center',
    gap: spacing.lg,
    paddingVertical: spacing.xxl,
  },
  emptyText: {
    fontSize: fontSize.body,
    color: colors.textSecondary,
  },
  summary: {
    gap: spacing.md,
    padding: spacing.lg,
    borderRadius: radius.lg,
    backgroundColor: colors.surface,
    ...shadow.card,
  },
  row: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  label: {
    fontSize: fontSize.body,
    color: colors.textSecondary,
  },
  value: {
    fontSize: fontSize.body,
    fontWeight: '700',
    color: colors.textPrimary,
  },
  free: {
    fontSize: fontSize.body,
    fontWeight: '700',
    color: colors.primary,
  },
  divider: {
    height: 1,
    backgroundColor: colors.chipBorder,
  },
  totalLabel: {
    fontSize: fontSize.large,
    fontWeight: '800',
    color: colors.textPrimary,
  },
  totalValue: {
    fontSize: fontSize.large,
    fontWeight: '800',
    color: colors.textPrimary,
  },
});
