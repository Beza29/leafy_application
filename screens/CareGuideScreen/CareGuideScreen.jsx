import { View, Text, Image, ScrollView } from 'react-native';
import Screen from '../../components/Screen/Screen';
import ScreenHeader from '../../components/ScreenHeader/ScreenHeader';
import CareItem from '../../components/CareItem/CareItem';
import CenteredMessage from '../../components/CenteredMessage/CenteredMessage';
import { getPlantById } from '../../services/plantService';
import { plantImages } from '../../data/plantImages';
import { guideFor, careFacts } from '../../utils/care';
import { tileColors } from '../../constants/theme';
import shared from '../shared.styles';
import styles from './CareGuideScreen.styles';

const CareGuideScreen = ({ id }) => {
  const plant = getPlantById(id);

  if (!plant) {
    return (
      <Screen>
        <ScreenHeader title="Care guide" />
        <CenteredMessage text="This plant does not exist." />
      </Screen>
    );
  }

  const guide = guideFor(plant.name);
  const tileColor = tileColors[(Number(plant.id) - 1) % tileColors.length];

  return (
    <Screen>
      <ScreenHeader title="Care guide" />
      <ScrollView
        contentContainerStyle={shared.content}
        showsVerticalScrollIndicator={false}
      >
        <View style={[styles.tile, { backgroundColor: tileColor }]}>
          <Image
            source={plantImages[plant.image]}
            style={styles.image}
            resizeMode="contain"
          />
        </View>
        <View>
          <Text style={styles.name}>{plant.name}</Text>
          <Text style={shared.label}>{guide.title}</Text>
        </View>
        {careFacts(guide).map((fact) => (
          <CareItem
            key={fact.id}
            icon={fact.icon}
            label={fact.label}
            value={fact.value}
          />
        ))}
        <Text style={shared.sectionTitle}>Tips</Text>
        <View style={shared.card}>
          {guide.tips.map((tip) => (
            <Text key={tip} style={shared.paragraph}>
              • {tip}
            </Text>
          ))}
        </View>
      </ScrollView>
    </Screen>
  );
};

export default CareGuideScreen;
