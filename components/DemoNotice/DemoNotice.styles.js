import { StyleSheet } from 'react-native';
import { fontSize, radius, spacing } from '../../constants/theme';

export default StyleSheet.create({
  box: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    gap: spacing.sm,
    padding: spacing.md,
    borderRadius: radius.md,
  },
  text: {
    flex: 1,
    fontSize: fontSize.small,
    lineHeight: 20,
    fontWeight: '600',
  },
});
