import PositionItem from '@/components/ex/PositionItem';
import { Ionicons } from '@expo/vector-icons';
import { useRouter } from 'expo-router';
import React, { useEffect, useState } from 'react';
import { ActivityIndicator, Alert, FlatList, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import api from '../../services/api';

type Position = {
  id: number;
  positionName: string;
  description: string;
  positionStatus: string;
  createdAt: string;
};

export default function PositionList() {
  const [positions, setPositions] = useState<Position[]>([]);
  const [loading, setLoading] = useState<boolean>(false);
const router = useRouter();

  const fetchPositions = async () => {
    try {
      setLoading(true);
      const response = await api.get('/positions');
      if (response.data && response.data.data) {
        setPositions(response.data.data);
      } else {
        Alert.alert('Lỗi', 'Không có dữ liệu trả về');
      }
    } catch (error) {
      Alert.alert('Lỗi', 'Không thể tải danh sách vị trí công việc');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchPositions();
  }, []);

  return (
    <View style={styles.container}>
      {loading ? (
        <ActivityIndicator size="large" color="#4CAF50" style={{ marginTop: 50 }} />
      ) : positions.length === 0 ? (
        <Text style={styles.emptyText}>Danh sách vị trí trống.</Text>
      ) : (
        <FlatList
          data={positions}
          keyExtractor={(item) => item.id.toString()}
          renderItem={({ item }) => (
            <PositionItem
              name={item.positionName}
              active={item.positionStatus === 'ACTIVE'}
              onEdit={() => Alert.alert('Chỉnh sửa', item.positionName)}
              onDelete={() =>
                setPositions((prev) => prev.filter((p) => p.id !== item.id))
              }
            />
          )}
        />
      )}

      <TouchableOpacity style={styles.addButton} onPress={fetchPositions}>
        <Ionicons name="refresh" size={28} color="#fff" />
      </TouchableOpacity>
      <TouchableOpacity
  style={styles.addButton}
  onPress={() => router.push('/positions/add')}
>
  <Ionicons name="add" size={28} color="#fff" />
</TouchableOpacity>
<TouchableOpacity
  onPress={() => router.push(`/positions/positionDetail?id=${item.id}`)}
>
</TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#f2f2f2', paddingTop: 10 },
  emptyText: { textAlign: 'center', marginTop: 50, color: '#888' },
  addButton: {
    position: 'absolute',
    bottom: 25,
    right: 25,
    backgroundColor: '#4CAF50',
    borderRadius: 30,
    width: 55,
    height: 55,
    justifyContent: 'center',
    alignItems: 'center',
  },
});