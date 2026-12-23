import { StyleSheet } from 'react-native';
import { colors, fontSize, spacing } from '../../constants/theme';

export default StyleSheet.create({
  header: {
    height: 56,
    justifyContent: 'center',
  },
  titleBlock: {
    gap: spacing.sm,
    paddingBottom: spacing.md,
  },
  title: {
    fontSize: fontSize.title,
    fontWeight: '800',
    color: colors.textPrimary,
  },
  subtitle: {
    fontSize: fontSize.body,
    color: colors.textSecondary,
  },
  formError: {
    fontSize: fontSize.small,
    textAlign: 'center',
    color: colors.error,
  },
  switchRow: {
    flexDirection: 'row',
    justifyContent: 'center',
  },
  switchText: {
    fontSize: fontSize.small,
    color: colors.textSecondary,
  },
  switchLink: {
    fontSize: fontSize.small,
    fontWeight: '700',
    color: colors.primary,
  },
});
