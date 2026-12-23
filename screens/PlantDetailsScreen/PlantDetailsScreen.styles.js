import { StyleSheet } from 'react-native';
import {
  colors,
  fontSize,
  radius,
  shadow,
  spacing,
} from '../../constants/theme';

export default StyleSheet.create({
  content: {
    gap: spacing.lg,
    paddingBottom: spacing.xl,
  },
  topBar: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  tile: {
    height: 280,
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: radius.xl,
  },
  image: {
    width: '70%',
    height: '85%',
  },
  titleRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  titleBlock: {
    flex: 1,
    gap: spacing.xs,
  },
  name: {
    fontSize: fontSize.title,
    fontWeight: '800',
    color: colors.textPrimary,
  },
  type: {
    fontSize: fontSize.body,
    color: colors.textSecondary,
  },
  rating: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.xs,
  },
  ratingText: {
    fontSize: fontSize.small,
    fontWeight: '700',
    color: colors.textPrimary,
  },
  facts: {
    flexDirection: 'row',
    gap: spacing.md,
  },
  sectionTitle: {
    fontSize: fontSize.large,
    fontWeight: '800',
    color: colors.textPrimary,
  },
  paragraph: {
    fontSize: fontSize.body,
    lineHeight: 24,
    color: colors.textSecondary,
  },
  review: {
    gap: spacing.xs,
    padding: spacing.lg,
    borderRadius: radius.md,
    backgroundColor: colors.surface,
    ...shadow.card,
  },
  reviewHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  reviewAuthor: {
    fontSize: fontSize.small,
    fontWeight: '800',
    color: colors.textPrimary,
  },
  reviewComment: {
    fontSize: fontSize.small,
    lineHeight: 20,
    color: colors.textSecondary,
  },
  footer: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.md,
    paddingTop: spacing.md,
  },
  priceLabel: {
    fontSize: fontSize.caption,
    color: colors.textSecondary,
  },
  price: {
    fontSize: fontSize.heading,
    fontWeight: '800',
    color: colors.textPrimary,
  },
  addButton: {
    flex: 1,
  },
  outOfStock: {
    flex: 1,
    textAlign: 'right',
    fontSize: fontSize.body,
    fontWeight: '700',
    color: colors.error,
  },
});
