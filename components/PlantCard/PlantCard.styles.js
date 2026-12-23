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
    width: 180,
    padding: spacing.sm,
    gap: spacing.sm,
    borderRadius: radius.lg,
    backgroundColor: colors.surface,
    ...shadow.card,
  },
  tile: {
    height: 160,
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: radius.md,
  },
  image: {
    width: '80%',
    height: '80%',
  },
  favorite: {
    position: 'absolute',
    top: spacing.sm,
    right: spacing.sm,
  },
  info: {
    gap: spacing.xs,
    paddingHorizontal: spacing.sm,
    paddingBottom: spacing.xs,
  },
  name: {
    fontSize: fontSize.body,
    fontWeight: '800',
    color: colors.textPrimary,
  },
  subtitle: {
    fontSize: fontSize.small,
    color: colors.textSecondary,
    textTransform: 'capitalize',
  },
  outOfStock: {
    color: colors.error,
    textTransform: 'none',
  },
  footer: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  price: {
    fontSize: fontSize.large,
    fontWeight: '800',
    color: colors.textPrimary,
  },
});
