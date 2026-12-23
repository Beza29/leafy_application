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
    width: 88,
    height: 88,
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
  subtitle: {
    fontSize: fontSize.small,
    color: colors.textSecondary,
  },
  outOfStock: {
    color: colors.error,
  },
  price: {
    fontSize: fontSize.body,
    fontWeight: '800',
    color: colors.textPrimary,
  },
  actions: {
    gap: spacing.sm,
    paddingRight: spacing.xs,
  },
});
