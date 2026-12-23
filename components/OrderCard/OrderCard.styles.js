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
    gap: spacing.md,
    padding: spacing.lg,
    borderRadius: radius.lg,
    backgroundColor: colors.surface,
    ...shadow.card,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  number: {
    fontSize: fontSize.body,
    fontWeight: '800',
    color: colors.textPrimary,
  },
  date: {
    fontSize: fontSize.small,
    color: colors.textSecondary,
  },
  status: {
    paddingVertical: spacing.xs,
    paddingHorizontal: spacing.md,
    borderRadius: radius.pill,
    backgroundColor: colors.primarySoft,
  },
  statusText: {
    fontSize: fontSize.caption,
    fontWeight: '700',
    color: colors.primaryDark,
  },
  thumbs: {
    flexDirection: 'row',
    gap: spacing.sm,
  },
  thumb: {
    width: 56,
    height: 56,
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: 12,
  },
  thumbImage: {
    width: '80%',
    height: '80%',
  },
  footer: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  count: {
    fontSize: fontSize.small,
    color: colors.textSecondary,
  },
  total: {
    fontSize: fontSize.large,
    fontWeight: '800',
    color: colors.textPrimary,
  },
});
