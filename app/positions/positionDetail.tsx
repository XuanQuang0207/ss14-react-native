import axios from 'axios';
import { useLocalSearchParams, useRouter } from 'expo-router';
import React, { useEffect, useState } from 'react';
import { ActivityIndicator, StyleSheet, Text, View } from 'react-native';

interface Position {
  id: number;
  positionName: string;
  positionStatus: string;
  description: string;
}

export default function PositionDetailScreen() {
  const { id } = useLocalSearchParams();
  const router = useRouter();
  const [position, setPosition] = useState<Position | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchPositionDetail = async () => {
      try {
        const token = 'YOUR_ACCESS_TOKEN';
        const response = await axios.get(
          `https://nest-api-public.ixe-agent.io.vn/api/v1/positions/${id}`,
          {
            headers: {
              Authorization: `Bearer ${token}`,
            },
          }
        );
        setPosition(response.data.data);
      } catch (error) {
        console.log('Lỗi khi lấy chi tiết vị trí:', error);
        setPosition(null);
      } finally {
        setLoading(false);
      }
    };

    if (id) fetchPositionDetail();
  }, [id]);

  if (loading) {
    return (
      <View style={styles.center}>
        <ActivityIndicator size="large" color="#007AFF" />
      </View>
    );
  }

  if (!position) {
    return (
      <View style={styles.center}>
        <Text style={styles.notFoundText}>Không tìm thấy vị trí.</Text>
      </View>
    );
  }

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Tên vị trí: {position.positionName}</Text>

      <View style={styles.statusWrapper}>
        <Text style={styles.label}>Trạng thái: </Text>
        <View
          style={[
            styles.statusBadge,
            position.positionStatus === 'ACTIVE'
              ? styles.active
              : styles.inactive,
          ]}
        >
          <Text style={styles.statusText}>
            {position.positionStatus === 'ACTIVE'
              ? 'Đang hoạt động'
              : 'Ngừng hoạt động'}
          </Text>
        </View>
      </View>

      <Text style={styles.label}>Mô tả: {position.description}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
    padding: 16,
  },
  title: {
    fontSize: 18,
    fontWeight: '600',
    marginBottom: 12,
  },
  label: {
    fontSize: 16,
    marginBottom: 8,
  },
  statusWrapper: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 12,
  },
  statusBadge: {
    paddingHorizontal: 12,
    paddingVertical: 4,
    borderRadius: 8,
  },
  active: {
    backgroundColor: 'green',
  },
  inactive: {
    backgroundColor: 'red',
  },
  statusText: {
    color: '#fff',
    fontWeight: 'bold',
  },
  center: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  notFoundText: {
    fontSize: 16,
    color: 'red',
  },
});