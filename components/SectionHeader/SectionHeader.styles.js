import { StyleSheet } from 'react-native';
import { colors, fontSize } from '../../constants/theme';

export default StyleSheet.create({
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  title: {
    fontSize: fontSize.heading,
    fontWeight: '800',
    color: colors.textPrimary,
  },
  action: {
    fontSize: fontSize.small,
    fontWeight: '700',
    color: colors.primary,
  },
});
