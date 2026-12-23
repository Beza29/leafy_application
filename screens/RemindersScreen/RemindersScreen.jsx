import { useState } from 'react';
import { View, Text, ScrollView } from 'react-native';
import Screen from '../../components/Screen/Screen';
import ScreenHeader from '../../components/ScreenHeader/ScreenHeader';
import ReminderCard from '../../components/ReminderCard/ReminderCard';
import OptionChip from '../../components/OptionChip/OptionChip';
import DemoNotice from '../../components/DemoNotice/DemoNotice';
import AppButton from '../../components/AppButton/AppButton';
import { usePlants } from '../../hooks/usePlants';
import { useReminders } from '../../hooks/useReminders';
import { FREQUENCIES, TIMES, newReminderId } from '../../utils/reminders';
import shared from '../shared.styles';

const RemindersScreen = () => {
  const { plants } = usePlants();
  const { items, saveReminder, deleteReminder, switchReminder } = useReminders();
  const [adding, setAdding] = useState(false);
  const [plantId, setPlantId] = useState(null);
  const [everyDays, setEveryDays] = useState(3);
  const [time, setTime] = useState('08:00');

  const handleSave = () => {
    const plant = plants.find((p) => p.id === plantId);
    if (!plant) return;
    saveReminder({
      id: newReminderId(),
      plantId: plant.id,
      plantName: plant.name,
      everyDays,
      time,
      enabled: true,
    });
    setAdding(false);
    setPlantId(null);
  };

  return (
    <Screen>
      <ScreenHeader title="Watering reminders" />
      <ScrollView
        contentContainerStyle={shared.content}
        showsVerticalScrollIndicator={false}
      >
        <DemoNotice
          tint="blue"
          icon="water"
          text="Open Leafy to see when each plant needs water next."
        />
        {items.length === 0 && !adding && (
          <View style={shared.empty}>
            <Text style={shared.emptyText}>You have no reminder yet.</Text>
          </View>
        )}
        {items.map((reminder) => (
          <ReminderCard
            key={reminder.id}
            reminder={reminder}
            onToggle={switchReminder}
            onDelete={deleteReminder}
          />
        ))}

        {adding ? (
          <View style={shared.card}>
            <Text style={shared.sectionTitle}>Plant</Text>
            <View style={shared.chipsRow}>
              {plants.map((plant) => (
                <OptionChip
                  key={plant.id}
                  label={plant.name}
                  selected={plantId === plant.id}
                  onPress={() => setPlantId(plant.id)}
                />
              ))}
            </View>
            <Text style={shared.sectionTitle}>How often</Text>
            <View style={shared.chipsRow}>
              {FREQUENCIES.map((f) => (
                <OptionChip
                  key={f.days}
                  label={f.label}
                  selected={everyDays === f.days}
                  onPress={() => setEveryDays(f.days)}
                />
              ))}
            </View>
            <Text style={shared.sectionTitle}>Time</Text>
            <View style={shared.chipsRow}>
              {TIMES.map((t) => (
                <OptionChip
                  key={t}
                  label={t}
                  selected={time === t}
                  onPress={() => setTime(t)}
                />
              ))}
            </View>
            <AppButton
              label="Save reminder"
              fullWidth
              disabled={!plantId}
              onPress={handleSave}
            />
            <AppButton
              label="Cancel"
              variant="outline"
              fullWidth
              onPress={() => setAdding(false)}
            />
          </View>
        ) : (
          <AppButton
            label="Add reminder"
            icon="add"
            fullWidth
            onPress={() => setAdding(true)}
          />
        )}
      </ScrollView>
    </Screen>
  );
};

export default RemindersScreen;
