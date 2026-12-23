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
    padding: spacing.sm,
    borderRadius: radius.lg,
    backgroundColor: colors.surface,
    ...shadow.card,
  },
  tile: {
    width: 80,
    height: 80,
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: radius.md,
  },
  image: {
    width: '80%',
    height: '80%',
  },
  info: {
    flex: 1,
    gap: spacing.xs,
  },
  name: {
    fontSize: fontSize.body,
    fontWeight: '800',
    color: colors.textPrimary,
  },
  status: {
    fontSize: fontSize.small,
    color: colors.textSecondary,
  },
  thirsty: {
    fontWeight: '700',
    color: colors.error,
  },
  footerRow: {
    flexDirection: 'row',
  },
  link: {
    fontSize: fontSize.small,
    fontWeight: '700',
    color: colors.primary,
  },
  water: {
    width: 48,
    height: 48,
    marginRight: spacing.sm,
    borderRadius: radius.pill,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: colors.primarySoft,
  },
  waterActive: {
    backgroundColor: colors.primary,
  },
  pressed: {
    opacity: 0.8,
  },
});
