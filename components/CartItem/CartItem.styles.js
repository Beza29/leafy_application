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
    gap: spacing.md,
    padding: spacing.sm,
    borderRadius: radius.lg,
    backgroundColor: colors.surface,
    ...shadow.card,
  },
  tile: {
    width: 96,
    height: 112,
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
    justifyContent: 'space-between',
    paddingVertical: spacing.xs,
    paddingRight: spacing.sm,
  },
  top: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: spacing.sm,
  },
  name: {
    flex: 1,
    fontSize: fontSize.body,
    fontWeight: '800',
    color: colors.textPrimary,
  },
  price: {
    fontSize: fontSize.large,
    fontWeight: '800',
    color: colors.primary,
  },
});
