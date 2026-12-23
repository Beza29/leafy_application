import { View, Text, Image } from 'react-native';
import InfoTag from '../InfoTag/InfoTag';
import styles from './Hero.styles';

const Hero = ({ image, title, description, tags = [] }) => {
  return (
    <View style={styles.container}>
      <View style={styles.imageWrapper}>
        <Image source={image} style={styles.image} resizeMode="contain" />
        {tags.map((tag) => (
          <InfoTag key={tag.title} {...tag} />
        ))}
      </View>
      <View style={styles.textBlock}>
        <Text style={styles.title}>{title}</Text>
        <Text style={styles.description}>{description}</Text>
      </View>
    </View>
  );
};

export default Hero;
