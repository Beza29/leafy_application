import { StyleSheet } from 'react-native';

import {
  colors,
  fontSize,
  layout,
  radius,
  shadow,
  spacing,
} from '../../constants/theme';

export default StyleSheet.create({
  content: {
    gap: spacing.lg,
    paddingBottom: layout.tabBarSpace,
  },
  titleRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  avatarWrapper: {
    position: 'relative',
  },
  editBadge: {
    position: 'absolute',
    right: 0,
    bottom: 0,
    width: 28,
    height: 28,
    borderRadius: 14,
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 2,
    borderColor: colors.background,
    backgroundColor: colors.primary,
  },
  title: {
    paddingVertical: spacing.sm,
    fontSize: fontSize.title,
    fontWeight: '800',
    color: colors.textPrimary,
  },
  profile: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.lg,
  },
  identity: {
    flex: 1,
    minWidth: 0,
    alignItems: 'flex-start',
    gap: spacing.xs,
  },
  name: {
    fontSize: fontSize.heading,
    fontWeight: '800',
    color: colors.textPrimary,
  },
  email: {
    fontSize: fontSize.small,
    color: colors.textSecondary,
  },
  badge: {
    paddingVertical: spacing.xs,
    paddingHorizontal: spacing.md,
    borderRadius: radius.pill,
    backgroundColor: colors.primarySoft,
  },
  badgeText: {
    fontSize: fontSize.caption,
    fontWeight: '700',
    color: colors.primaryDark,
  },
  stats: {
    flexDirection: 'row',
    gap: spacing.md,
  },
  menu: {
    paddingHorizontal: spacing.md,
    borderRadius: radius.lg,
    backgroundColor: colors.surface,
    ...shadow.card,
  },
  logout: {
    height: 56,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: spacing.sm,
    borderRadius: radius.pill,
    borderWidth: 1,
    borderColor: colors.favorite,
  },
  pressed: {
    opacity: 0.6,
  },
  logoutLabel: {
    fontSize: fontSize.body,
    fontWeight: '700',
    color: colors.favorite,
  },
});
