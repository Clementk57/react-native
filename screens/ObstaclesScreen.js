import React, { useCallback, useState } from 'react';
import { View, Text, FlatList, StyleSheet, TouchableOpacity, Alert } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useFocusEffect, useNavigation } from '@react-navigation/native';
import { getObstacles, deleteObstacle } from '../storage/obstacles';

function Item({ item, onDelete }) {
  const hasCoords = typeof item.lat === 'number' && typeof item.lon === 'number';
  return (
    <View style={styles.card}>
      <View style={{ flex: 1 }}>
        <Text style={styles.title}>{item.title}</Text>
        {item.description ? <Text style={styles.desc}>{item.description}</Text> : null}
        {hasCoords ? (
          <Text style={styles.coords}>
            📍 {item.lat.toFixed(6)}, {item.lon.toFixed(6)}
          </Text>
        ) : (
          <Text style={styles.coordsMuted}>— pas de coordonnées —</Text>
        )}
        <Text style={styles.date}>
          Ajouté le {new Date(item.createdAt).toLocaleString()}
        </Text>
      </View>
      <TouchableOpacity
        accessibilityLabel="Supprimer"
        style={styles.delBtn}
        onPress={() =>
          Alert.alert(
            'Supprimer',
            `Supprimer l'obstacle « ${item.title} » ?`,
            [
              { text: 'Annuler', style: 'cancel' },
              { text: 'Supprimer', style: 'destructive', onPress: () => onDelete(item.id) },
            ]
          )
        }
      >
        <Ionicons name="trash" size={22} />
      </TouchableOpacity>
    </View>
  );
}

export default function ObstaclesScreen() {
  const nav = useNavigation();
  const [list, setList] = useState([]);

  const refresh = useCallback(async () => {
    const data = await getObstacles();
    // tri du plus récent au plus ancien
    data.sort((a, b) => (b.createdAt || 0) - (a.createdAt || 0));
    setList(data);
  }, []);

  useFocusEffect(
    useCallback(() => {
      refresh();
    }, [refresh])
  );

  const handleDelete = async (id) => {
    const next = await deleteObstacle(id);
    next.sort((a, b) => (b.createdAt || 0) - (a.createdAt || 0));
    setList(next);
  };

  return (
    <View style={styles.container}>
      {list.length === 0 ? (
        <View style={styles.empty}>
          <Ionicons name="trail-sign-outline" size={48} />
          <Text style={styles.emptyTitle}>Aucun obstacle</Text>
          <Text style={styles.emptyText}>Ajoute le premier avec le bouton +</Text>
        </View>
      ) : (
        <FlatList
          data={list}
          keyExtractor={(it) => it.id}
          contentContainerStyle={{ padding: 16, paddingBottom: 100 }}
          renderItem={({ item }) => <Item item={item} onDelete={handleDelete} />}
        />
      )}

      <TouchableOpacity
        style={styles.fab}
        onPress={() => nav.navigate('AddObstacle')}
        accessibilityLabel="Ajouter un obstacle"
      >
        <Ionicons name="add" size={28} />
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1 },
  card: {
    flexDirection: 'row',
    padding: 14,
    borderRadius: 10,
    backgroundColor: '#fff',
    marginBottom: 12,
    elevation: 2,
    shadowOpacity: 0.1,
    shadowRadius: 6,
    shadowOffset: { width: 0, height: 2 },
  },
  title: { fontSize: 16, fontWeight: '600', marginBottom: 4 },
  desc: { color: '#333', marginBottom: 6 },
  coords: { fontStyle: 'italic', marginTop: 2 },
  coordsMuted: { fontStyle: 'italic', opacity: 0.5, marginTop: 2 },
  date: { marginTop: 6, fontSize: 12, opacity: 0.6 },
  delBtn: {
    justifyContent: 'center',
    paddingLeft: 12,
    paddingHorizontal: 8,
  },
  fab: {
    position: 'absolute',
    right: 16,
    bottom: 24,
    width: 56,
    height: 56,
    borderRadius: 28,
    backgroundColor: '#e6f0ff',
    justifyContent: 'center',
    alignItems: 'center',
    elevation: 3,
  },
  empty: { flex: 1, justifyContent: 'center', alignItems: 'center', gap: 8 },
  emptyTitle: { fontSize: 18, fontWeight: '700' },
  emptyText: { opacity: 0.7 },
});
