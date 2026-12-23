import { View, TextInput, Pressable } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { colors } from '../../constants/theme';
import styles from './SearchBar.styles';

const SearchBar = ({ value, onChangeText, placeholder = 'Search plants' }) => {
  return (
    <View style={styles.box}>
      <Ionicons name="search-outline" size={20} color={colors.placeholder} />
      <TextInput
        style={styles.input}
        value={value}
        onChangeText={onChangeText}
        placeholder={placeholder}
        placeholderTextColor={colors.placeholder}
        autoCapitalize="none"
        autoCorrect={false}
        returnKeyType="search"
      />
      {value.length > 0 && (
        <Pressable
          onPress={() => onChangeText('')}
          accessibilityRole="button"
          accessibilityLabel="Clear search"
          hitSlop={8}
        >
          <Ionicons name="close-circle" size={20} color={colors.placeholder} />
        </Pressable>
      )}
    </View>
  );
};

export default SearchBar;
