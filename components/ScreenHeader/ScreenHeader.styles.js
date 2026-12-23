import { StyleSheet } from 'react-native';
import { colors, fontSize, spacing } from '../../constants/theme';

export default StyleSheet.create({
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.md,
    paddingBottom: spacing.lg,
  },
  title: {
    flex: 1,
    fontSize: fontSize.heading,
    fontWeight: '800',
    color: colors.textPrimary,
  },
  right: {
    minWidth: 44,
    alignItems: 'flex-end',
  },
});
