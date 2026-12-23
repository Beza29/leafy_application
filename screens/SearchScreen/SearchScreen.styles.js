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
  searchRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.md,
  },
  empty: {
    paddingVertical: spacing.xl,
    textAlign: 'center',
    fontSize: fontSize.body,
    color: colors.textSecondary,
  },
});
