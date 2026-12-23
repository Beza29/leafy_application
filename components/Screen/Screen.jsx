import { View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import styles from './Screen.styles';

const Screen = ({ children, edges = ['top', 'bottom'] }) => {
  return (
    <SafeAreaView style={styles.safe} edges={edges}>
      <View style={styles.content}>{children}</View>
    </SafeAreaView>
  );
};

export default Screen;
