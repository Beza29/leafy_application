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
    padding: spacing.xl,
    borderRadius: radius.lg,
    backgroundColor: colors.dark,
    ...shadow.card,
  },
  top: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  brand: {
    fontSize: fontSize.large,
    fontWeight: '800',
    color: colors.surface,
  },
  badge: {
    paddingVertical: 2,
    paddingHorizontal: spacing.sm,
    borderRadius: radius.pill,
    backgroundColor: colors.primary,
  },
  badgeText: {
    fontSize: fontSize.caption,
    fontWeight: '700',
    color: colors.surface,
  },
  number: {
    fontSize: fontSize.heading,
    fontWeight: '700',
    letterSpacing: 1,
    color: colors.surface,
  },
  bottom: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  small: {
    fontSize: fontSize.caption,
    color: colors.textOnDark,
  },
  value: {
    fontSize: fontSize.small,
    fontWeight: '700',
    color: colors.surface,
  },
  actions: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  link: {
    fontSize: fontSize.small,
    fontWeight: '700',
    color: colors.primarySoft,
  },
});
