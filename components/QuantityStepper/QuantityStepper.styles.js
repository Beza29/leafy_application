import { StyleSheet } from 'react-native';
import { colors, fontSize, radius, spacing } from '../../constants/theme';

export default StyleSheet.create({
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.md,
  },
  button: {
    width: 36,
    height: 36,
    borderRadius: radius.pill,
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 1,
    borderColor: colors.chipBorder,
    backgroundColor: colors.surface,
  },
  disabled: {
    opacity: 0.4,
  },
  value: {
    minWidth: 24,
    textAlign: 'center',
    fontSize: fontSize.body,
    fontWeight: '800',
    color: colors.textPrimary,
  },
});
