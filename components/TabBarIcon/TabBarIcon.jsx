import { View } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { colors } from '../../constants/theme';
import styles from './TabBarIcon.styles';

// One icon of the floating tab bar. The active one sits in a green circle.
const TabBarIcon = ({ name, focused, badge }) => {
  return (
    <View style={[styles.circle, focused && styles.circleActive]}>
      <Ionicons
        name={focused ? name : `${name}-outline`}
        size={24}
        color={focused ? colors.surface : colors.textOnDark}
      />
      {badge > 0 && (
        <View style={styles.badge}>
          <Ionicons name="ellipse" size={8} color={colors.favorite} />
        </View>
      )}
    </View>
  );
};

export default TabBarIcon;
