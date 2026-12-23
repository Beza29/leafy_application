import { StyleSheet } from 'react-native';
import { spacing } from '../../constants/theme';

export default StyleSheet.create({
  item: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.md,
  },
  tile: {
    width: 56,
    height: 56,
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: 12,
  },
  image: {
    width: '80%',
    height: '80%',
  },
  info: {
    flex: 1,
  },
});
