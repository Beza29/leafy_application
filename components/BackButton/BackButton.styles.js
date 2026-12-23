import { StyleSheet } from 'react-native';
import { colors, shadow } from '../../constants/theme';

export default StyleSheet.create({
  button: {
    width: 44,
    height: 44,
    borderRadius: 22,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: colors.surface,
    ...shadow.card,
  },
  pressed: {
    opacity: 0.7,
  },
});
