import { StyleSheet } from 'react-native';
import { colors, fontSize, layout, spacing } from '../../constants/theme';

export default StyleSheet.create({
  content: {
    gap: spacing.lg,
    paddingBottom: layout.tabBarSpace,
  },
  searchRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.md,
  },
  list: {
    gap: spacing.md,
    paddingBottom: spacing.sm,
  },
  message: {
    alignItems: 'center',
    gap: spacing.lg,
    paddingVertical: spacing.xl,
  },
  messageText: {
    fontSize: fontSize.body,
    color: colors.textSecondary,
  },
});
