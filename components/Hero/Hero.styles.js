import { StyleSheet } from 'react-native';
import { colors, fontSize, spacing } from '../../constants/theme';

export default StyleSheet.create({
  container: {
    flex: 1,
  },
  imageWrapper: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
  },
  image: {
    width: '100%',
    height: '100%',
  },
  textBlock: {
    gap: spacing.md,
    paddingBottom: spacing.xl,
  },
  title: {
    fontSize: fontSize.title,
    fontWeight: '800',
    lineHeight: 38,
    color: colors.textPrimary,
  },
  description: {
    fontSize: fontSize.body,
    lineHeight: 24,
    color: colors.textSecondary,
  },
});
