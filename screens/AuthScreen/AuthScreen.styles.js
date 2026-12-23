import { StyleSheet } from 'react-native';
import { colors, fontSize, spacing } from '../../constants/theme';

export default StyleSheet.create({
  header: {
    height: 44,
    justifyContent: 'center',
  },
  actions: {
    gap: spacing.md,
  },
  terms: {
    textAlign: 'center',
    fontSize: fontSize.caption,
    color: colors.textSecondary,
  },
});
