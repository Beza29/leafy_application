import { StyleSheet } from 'react-native';
import { colors, fontSize, spacing } from '../../constants/theme';

export default StyleSheet.create({
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  identity: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.md,
  },
  texts: {
    flex: 1,
  },
  greeting: {
    fontSize: fontSize.small,
    color: colors.textSecondary,
  },
  name: {
    fontSize: fontSize.large,
    fontWeight: '800',
    color: colors.textPrimary,
  },
});
