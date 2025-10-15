import axios from 'axios';
import React, { useEffect, useState } from 'react';
import { Alert, Modal, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import Icon from 'react-native-vector-icons/MaterialIcons';

interface Position {
  id: number;
  positionName: string;
  positionStatus: string;
  description?: string;
}

const PositionList = () => {
  const [positions, setPositions] = useState<Position[]>([]);
  const [isModalVisible, setIsModalVisible] = useState(false);
  const [selectedId, setSelectedId] = useState<number | null>(null);

  const token =
    'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.test.reactnative.example.to61254';

  // 🧠 Lấy danh sách vị trí
  const fetchPositions = async () => {
    try {
      const response = await axios.get('https://nest-api-public.ixe-agent.io.vn/api/v1/positions', {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });
      setPositions(response.data);
    } catch (error) {
      console.error('Lỗi khi lấy danh sách vị trí:', error);
    }
  };

  useEffect(() => {
    fetchPositions();
  }, []);

  const handleDelete = async () => {
    if (!selectedId) return;

    try {
      await axios.delete(
        `https://nest-api-public.ixe-agent.io.vn/api/v1/positions/${selectedId}`,
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );

      setIsModalVisible(false);
      setSelectedId(null);

      fetchPositions();

    } catch (error) {
      console.error('Lỗi khi xóa vị trí:', error);
      Alert.alert('Lỗi', 'Không thể xóa vị trí, vui lòng thử lại!');
    }
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Vị trí</Text>

      {positions.map((item) => (
        <View key={item.id} style={styles.item}>
          <View>
            <Text style={styles.name}>{item.positionName}</Text>
            <Text style={item.positionStatus === 'active' ? styles.active : styles.inactive}>
              {item.positionStatus === 'active' ? 'Đang hoạt động' : 'Ngừng hoạt động'}
            </Text>
          </View>

          <View style={styles.actions}>
            <TouchableOpacity>
              <Icon name="edit" size={22} color="#007bff" />
            </TouchableOpacity>

            <TouchableOpacity
              onPress={() => {
                setSelectedId(item.id);
                setIsModalVisible(true);
              }}
            >
              <Icon name="delete" size={22} color="red" />
            </TouchableOpacity>
          </View>
        </View>
      ))}

      <Modal transparent visible={isModalVisible} animationType="fade">
        <View style={styles.modalBackground}>
          <View style={styles.modalContainer}>
            <Text style={styles.modalTitle}>Xóa vị trí</Text>
            <Text style={styles.modalText}>Bạn có chắc chắn muốn xóa vị trí này?</Text>

            <View style={styles.modalButtons}>
              <TouchableOpacity
                onPress={() => setIsModalVisible(false)}
                style={styles.cancelButton}
              >
                <Text style={styles.cancelText}>HỦY</Text>
              </TouchableOpacity>

              <TouchableOpacity onPress={handleDelete} style={styles.deleteButton}>
                <Text style={styles.deleteText}>XÓA</Text>
              </TouchableOpacity>
            </View>
          </View>
        </View>
      </Modal>
    </View>
  );
};

export default PositionList;

const styles = StyleSheet.create({
  container: { flex: 1, padding: 16, backgroundColor: '#fff' },
  title: { fontSize: 20, fontWeight: 'bold', marginBottom: 12 },
  item: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    backgroundColor: '#fafafa',
    padding: 12,
    marginBottom: 10,
    borderRadius: 10,
    shadowColor: '#000',
    shadowOpacity: 0.1,
    shadowRadius: 2,
  },
  name: { fontSize: 16, fontWeight: '500' },
  active: { color: 'green', marginTop: 4 },
  inactive: { color: 'red', marginTop: 4 },
  actions: { flexDirection: 'row', gap: 12 },
  modalBackground: {
    flex: 1,
    backgroundColor: 'rgba(0,0,0,0.3)',
    justifyContent: 'center',
    alignItems: 'center',
  },
  modalContainer: {
    width: 300,
    backgroundColor: '#fff',
    borderRadius: 10,
    padding: 20,
    elevation: 5,
  },
  modalTitle: { fontSize: 18, fontWeight: 'bold', marginBottom: 10 },
  modalText: { fontSize: 15, marginBottom: 20 },
  modalButtons: { flexDirection: 'row', justifyContent: 'flex-end', gap: 15 },
  cancelButton: { paddingHorizontal: 10 },
  deleteButton: { paddingHorizontal: 10 },
  cancelText: { color: '#007bff', fontWeight: 'bold' },
  deleteText: { color: 'red', fontWeight: 'bold' },
});