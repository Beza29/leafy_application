import { StyleSheet } from 'react-native';
import { colors, fontSize, radius, spacing } from '../../constants/theme';

export default StyleSheet.create({
  input: {
    minHeight: 120,
    padding: spacing.lg,
    borderRadius: radius.md,
    borderWidth: 1.5,
    borderColor: colors.border,
    backgroundColor: colors.background,
    fontSize: fontSize.body,
    color: colors.textPrimary,
  },
  inputError: {
    borderColor: colors.error,
  },
});
