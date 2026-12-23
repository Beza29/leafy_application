import { View, Text } from 'react-native';
import Avatar from '../Avatar/Avatar';
import IconButton from '../IconButton/IconButton';
import styles from './HomeHeader.styles';

const HomeHeader = ({ greeting, name, cartCount, onCartPress }) => {
  return (
    <View style={styles.row}>
      <View style={styles.identity}>
        <Avatar name={name} />
        <View style={styles.texts}>
          <Text style={styles.greeting}>{greeting}</Text>
          <Text style={styles.name} numberOfLines={1}>
            {name}
          </Text>
        </View>
      </View>
      <IconButton
        icon="bag-outline"
        badge={cartCount}
        onPress={onCartPress}
        accessibilityLabel="Open cart"
      />
    </View>
  );
};

export default HomeHeader;
