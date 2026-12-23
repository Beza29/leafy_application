import { StyleSheet } from 'react-native';
import { colors, fontSize, radius, shadow, spacing } from '../constants/theme';

// Styles shared by the secondary screens (lists, forms, summaries).
export default StyleSheet.create({
  content: {
    gap: spacing.lg,
    paddingBottom: spacing.xxl,
  },
  tabContent: {
    gap: spacing.lg,
    paddingBottom: 120,
  },
  empty: {
    alignItems: 'center',
    gap: spacing.lg,
    paddingVertical: spacing.xxl,
  },
  emptyText: {
    textAlign: 'center',
    fontSize: fontSize.body,
    color: colors.textSecondary,
  },
  sectionTitle: {
    fontSize: fontSize.large,
    fontWeight: '800',
    color: colors.textPrimary,
  },
  paragraph: {
    fontSize: fontSize.body,
    lineHeight: 24,
    color: colors.textSecondary,
  },
  chipsRow: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: spacing.sm,
  },
  card: {
    gap: spacing.md,
    padding: spacing.lg,
    borderRadius: radius.lg,
    backgroundColor: colors.surface,
    ...shadow.card,
  },
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: spacing.md,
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
  total: {
    fontSize: fontSize.large,
    fontWeight: '800',
    color: colors.textPrimary,
  },
  link: {
    fontSize: fontSize.small,
    fontWeight: '700',
    color: colors.primary,
  },
  error: {
    fontSize: fontSize.small,
    textAlign: 'center',
    color: colors.error,
  },
});
