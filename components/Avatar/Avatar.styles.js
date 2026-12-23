import { StyleSheet } from 'react-native';
import { colors } from '../../constants/theme';

export default StyleSheet.create({
  circle: {
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: colors.primarySoft,
  },
  initial: {
    fontWeight: '800',
    color: colors.primaryDark,
  },
});
