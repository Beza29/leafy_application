import { StyleSheet } from 'react-native';
import { colors, fontSize, layout, spacing } from '../../constants/theme';

export default StyleSheet.create({
  content: {
    gap: spacing.lg,
    paddingBottom: layout.tabBarSpace,
  },
  title: {
    paddingVertical: spacing.sm,
    fontSize: fontSize.title,
    fontWeight: '800',
    color: colors.textPrimary,
  },
  empty: {
    alignItems: 'center',
    gap: spacing.lg,
    paddingVertical: spacing.xxl,
  },
  emptyText: {
    textAlign: 'center',
    fontSize: fontSize.body,
    color: colors.textSecondary,
  },
});
