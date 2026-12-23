import { StyleSheet } from 'react-native';
import { colors, fontSize, radius, spacing } from '../../constants/theme';

export default StyleSheet.create({
  banner: {
    flexDirection: 'row',
    alignItems: 'center',
    overflow: 'hidden',
    padding: spacing.xl,
    borderRadius: radius.lg,
    backgroundColor: colors.primary,
  },
  texts: {
    flex: 1,
    gap: spacing.sm,
  },
  tag: {
    fontSize: fontSize.caption,
    fontWeight: '700',
    color: colors.primarySoft,
  },
  title: {
    fontSize: fontSize.banner,
    fontWeight: '800',
    lineHeight: 28,
    color: colors.surface,
  },
  code: {
    fontSize: fontSize.small,
    color: colors.primarySoft,
  },
  image: {
    width: 110,
    height: 110,
  },
});
