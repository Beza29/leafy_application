import { StyleSheet } from 'react-native';
import { colors, fontSize, radius } from '../../constants/theme';

export default StyleSheet.create({
  tile: {
    height: 180,
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: radius.xl,
  },
  image: {
    width: '60%',
    height: '85%',
  },
  name: {
    fontSize: fontSize.title,
    fontWeight: '800',
    color: colors.textPrimary,
  },
});
