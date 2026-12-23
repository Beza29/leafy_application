import { StyleSheet } from 'react-native';
import {
  colors,
  fontSize,
  radius,
  shadow,
  spacing,
} from '../../constants/theme';

export default StyleSheet.create({
  item: {
    padding: spacing.lg,
    gap: spacing.md,
    borderRadius: radius.md,
    backgroundColor: colors.surface,
    ...shadow.card,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.md,
  },
  question: {
    flex: 1,
    fontSize: fontSize.body,
    fontWeight: '700',
    color: colors.textPrimary,
  },
  answer: {
    fontSize: fontSize.small,
    lineHeight: 22,
    color: colors.textSecondary,
  },
});
