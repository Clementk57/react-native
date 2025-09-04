import React from 'react';
import { View, Text, StyleSheet, FlatList, TouchableOpacity, Linking, Alert } from 'react-native';
import { Ionicons } from '@expo/vector-icons';

const CONTACTS = [
  { id: '1', name: 'PC Sécurité', phone: '+33123456789' },
  { id: '2', name: 'Gendarmerie Locale', phone: '17' },
  { id: '3', name: 'Électricien (feux)', phone: '+33987654321' },
  { id: '4', name: 'SNCF Passage à niveau', phone: '+33112233445' },
];

export default function ContactsScreen() {
  const call = async (tel) => {
    const url = `tel:${tel}`;
    const supported = await Linking.canOpenURL(url);
    if (!supported) {
      Alert.alert('Appel impossible', 'Ce périphérique ne peut pas lancer un appel.');
      return;
    }
    Linking.openURL(url);
  };

  return (
    <FlatList
      contentContainerStyle={{ padding: 16 }}
      data={CONTACTS}
      keyExtractor={(it) => it.id}
      renderItem={({ item }) => (
        <View style={styles.row}>
          <View style={{ flex: 1 }}>
            <Text style={styles.name}>{item.name}</Text>
            <Text style={styles.phone}>{item.phone}</Text>
          </View>
          <TouchableOpacity style={styles.callBtn} onPress={() => call(item.phone)}>
            <Ionicons name="call" size={20} />
            <Text style={{ marginLeft: 6, fontWeight: '600' }}>Appeler</Text>
          </TouchableOpacity>
        </View>
      )}
      ItemSeparatorComponent={() => <View style={{ height: 10 }} />}
    />
  );
}

const styles = StyleSheet.create({
  row: {
    backgroundColor: '#fff',
    borderRadius: 10,
    padding: 14,
    elevation: 2,
    shadowOpacity: 0.1,
    shadowRadius: 6,
    shadowOffset: { width: 0, height: 2 },
    flexDirection: 'row',
    alignItems: 'center',
  },
  name: { fontWeight: '700', fontSize: 16 },
  phone: { opacity: 0.7, marginTop: 2 },
  callBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    borderRadius: 8,
    borderWidth: 1,
    borderColor: '#1f6feb',
    paddingHorizontal: 10,
    paddingVertical: 8,
    backgroundColor: '#f5f9ff',
  },
});
