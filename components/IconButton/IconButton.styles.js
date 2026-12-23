import { StyleSheet } from 'react-native';
import { colors, radius } from '../../constants/theme';

export default StyleSheet.create({
  base: {
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: radius.pill,
  },
  light: {
    backgroundColor: colors.surface,
    borderWidth: 1,
    borderColor: colors.chipBorder,
  },
  primary: {
    backgroundColor: colors.primary,
  },
  dark: {
    backgroundColor: colors.dark,
  },
  sm: { width: 36, height: 36 },
  md: { width: 48, height: 48 },
  lg: { width: 56, height: 56 },
  disabled: {
    opacity: 0.4,
  },
  pressed: {
    opacity: 0.8,
  },
  badge: {
    position: 'absolute',
    top: -2,
    right: -2,
    minWidth: 18,
    height: 18,
    paddingHorizontal: 4,
    borderRadius: 9,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: colors.favorite,
  },
  badgeText: {
    fontSize: 10,
    fontWeight: '800',
    color: colors.surface,
  },
});
