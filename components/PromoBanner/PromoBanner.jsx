import { View, Text, Image } from 'react-native';
import styles from './PromoBanner.styles';

const PromoBanner = () => {
  return (
    <View style={styles.banner}>
      <View style={styles.texts}>
        <Text style={styles.tag}>Spring offer</Text>
        <Text style={styles.title}>Up to 20% off{'\n'}on house plants</Text>
        <Text style={styles.code}>Use code SPRING20</Text>
      </View>
      <Image
        source={require('../../assets/images/banner/banner-plant.png')}
        style={styles.image}
        resizeMode="contain"
      />
    </View>
  );
};

export default PromoBanner;
