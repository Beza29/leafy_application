import { StyleSheet } from 'react-native';
import { spacing } from '../../constants/theme';

export default StyleSheet.create({
  flex: {
    flex: 1,
  },
  content: {
    flexGrow: 1,
    gap: spacing.lg,
    paddingBottom: spacing.xl,
  },
});
