import React, { useState } from 'react';
import { View, Text, TextInput, StyleSheet, TouchableOpacity, Alert } from 'react-native';
import * as Location from 'expo-location';
import { addObstacle } from '../storage/obstacles';

export default function AddObstacleScreen({ navigation }) {
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [lat, setLat] = useState('');
  const [lon, setLon] = useState('');
  const [loading, setLoading] = useState(false);

  const fillCurrentLocation = async () => {
    try {
      setLoading(true);
      const { status } = await Location.requestForegroundPermissionsAsync();
      if (status !== 'granted') {
        Alert.alert('Permission', "L'accès à la localisation est requis pour utiliser ce bouton.");
        return;
      }
      const pos = await Location.getCurrentPositionAsync({ accuracy: Location.Accuracy.Balanced });
      setLat(String(pos.coords.latitude));
      setLon(String(pos.coords.longitude));
    } catch (e) {
      Alert.alert('Erreur', "Impossible d'obtenir la position.");
    } finally {
      setLoading(false);
    }
  };

  const isValidCoord = (n, min, max) => Number.isFinite(n) && n >= min && n <= max;

  const onSave = async () => {
    const trimmed = title.trim();
    if (!trimmed) {
      Alert.alert('Validation', 'Le titre est obligatoire.');
      return;
    }

    let latNum, lonNum;
    if (lat || lon) {
      latNum = parseFloat(lat.replace(',', '.'));
      lonNum = parseFloat(lon.replace(',', '.'));
      if (!isValidCoord(latNum, -90, 90) || !isValidCoord(lonNum, -180, 180)) {
        Alert.alert('Validation', 'Coordonnées invalides.');
        return;
      }
    }

    const item = {
      id: Math.random().toString(36).slice(2),
      title: trimmed,
      description: description.trim() || undefined,
      lat: lat ? latNum : undefined,
      lon: lon ? lonNum : undefined,
      createdAt: Date.now(),
    };

    await addObstacle(item);
    navigation.goBack();
  };

  return (
    <View style={styles.container}>
      <Text style={styles.label}>Titre *</Text>
      <TextInput
        style={styles.input}
        placeholder="Ex. Feu tricolore à déposer"
        value={title}
        onChangeText={setTitle}
      />

      <Text style={styles.label}>Description</Text>
      <TextInput
        style={[styles.input, { height: 90 }]}
        placeholder="Détails, consignes, matériel requis…"
        value={description}
        onChangeText={setDescription}
        multiline
      />

      <View style={styles.row}>
        <View style={{ flex: 1 }}>
          <Text style={styles.label}>Latitude</Text>
          <TextInput
            style={styles.input}
            placeholder="48.692054"
            keyboardType="decimal-pad"
            value={lat}
            onChangeText={setLat}
          />
        </View>
        <View style={{ width: 12 }} />
        <View style={{ flex: 1 }}>
          <Text style={styles.label}>Longitude</Text>
          <TextInput
            style={styles.input}
            placeholder="6.184417"
            keyboardType="decimal-pad"
            value={lon}
            onChangeText={setLon}
          />
        </View>
      </View>

      <TouchableOpacity
        style={[styles.btn, styles.outline]}
        onPress={fillCurrentLocation}
        disabled={loading}
      >
        <Text style={styles.btnText}>{loading ? 'Récupération…' : 'Utiliser ma position'}</Text>
      </TouchableOpacity>

      <TouchableOpacity style={[styles.btn, styles.primary]} onPress={onSave}>
        <Text style={[styles.btnText, styles.primaryText]}>Enregistrer</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 16 },
  label: { fontWeight: '600', marginBottom: 6 },
  input: {
    backgroundColor: '#fff',
    borderRadius: 8,
    paddingHorizontal: 12,
    paddingVertical: 10,
    marginBottom: 12,
    borderWidth: 1,
    borderColor: '#ddd',
  },
  row: { flexDirection: 'row', marginBottom: 12 },
  btn: {
    paddingVertical: 12,
    borderRadius: 10,
    alignItems: 'center',
    marginTop: 6,
  },
  outline: {
    borderWidth: 1,
    borderColor: '#1f6feb',
    backgroundColor: '#f5f9ff',
  },
  primary: { backgroundColor: '#1f6feb' },
  btnText: { fontWeight: '700' },
  primaryText: { color: '#fff' },
});
