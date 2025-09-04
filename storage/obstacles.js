import AsyncStorage from '@react-native-async-storage/async-storage';

const KEY = '@obstacles_v1';

export async function getObstacles() {
  try {
    const raw = await AsyncStorage.getItem(KEY);
    return raw ? JSON.parse(raw) : [];
  } catch {
    return [];
  }
}

export async function saveObstacles(list) {
  await AsyncStorage.setItem(KEY, JSON.stringify(list));
}

export async function addObstacle(item) {
  const list = await getObstacles();
  const next = [item, ...list];
  await saveObstacles(next);
  return next;
}

export async function deleteObstacle(id) {
  const list = await getObstacles();
  const next = list.filter(o => o.id !== id);
  await saveObstacles(next);
  return next;
}
