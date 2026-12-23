import { View, Text } from 'react-native';
import styles from './CenteredMessage.styles';

const CenteredMessage = ({ text, children }) => {
  return (
    <View style={styles.container}>
      <Text style={styles.text}>{text}</Text>
      {children}
    </View>
  );
};

export default CenteredMessage;
