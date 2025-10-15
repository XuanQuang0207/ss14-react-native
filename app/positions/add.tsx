import { Picker } from '@react-native-picker/picker';
import { useRouter } from 'expo-router';
import React, { useState } from 'react';
import { Alert, StyleSheet, Text, TextInput, TouchableOpacity, View } from 'react-native';
import api from '../../services/api';

export default function AddPositionScreen() {
  const router = useRouter();

  const [positionName, setPositionName] = useState('');
  const [description, setDescription] = useState('');
  const [positionStatus, setPositionStatus] = useState('ACTIVE');
  const [loading, setLoading] = useState(false);

  const handleSubmit = async () => {
    if (!positionName.trim()) {
      Alert.alert('Lỗi', 'Tên vị trí không được để trống');
      return;
    }
    if (!positionStatus) {
      Alert.alert('Lỗi', 'Trạng thái không được để trống');
      return;
    }

    try {
      setLoading(true);
      const body = { positionName, description, positionStatus };
      const response = await api.post('/positions', body);

      if (response.status === 201 || response.data.statusCode === 201) {
        Alert.alert('Thành công', 'Thêm mới vị trí thành công!');
        router.back(); 
      } else {
        Alert.alert('Lỗi', response.data.message || 'Thêm mới thất bại');
      }
    } catch (error: any) {
      if (error.response?.data?.message) {
        Alert.alert('Lỗi', error.response.data.message);
      } else {
        Alert.alert('Lỗi', 'Không thể kết nối đến server');
      }
    } finally {
      setLoading(false);
    }
  };

  return (
    <View style={styles.container}>
      <Text style={styles.label}>Tên vị trí</Text>
      <TextInput
        style={styles.input}
        placeholder="Nhập tên vị trí"
        value={positionName}
        onChangeText={setPositionName}
      />

      <Text style={styles.label}>Mô tả</Text>
      <TextInput
        style={[styles.input, { height: 80 }]}
        placeholder="Nhập mô tả"
        value={description}
        onChangeText={setDescription}
        multiline
      />

      <Text style={styles.label}>Trạng thái</Text>
      <View style={styles.pickerWrapper}>
        <Picker
          selectedValue={positionStatus}
          onValueChange={(value) => setPositionStatus(value)}
        >
          <Picker.Item label="Đang hoạt động" value="ACTIVE" />
          <Picker.Item label="Ngừng hoạt động" value="INACTIVE" />
        </Picker>
      </View>

      <TouchableOpacity
        style={[styles.button, loading && { opacity: 0.7 }]}
        onPress={handleSubmit}
        disabled={loading}
      >
        <Text style={styles.buttonText}>
          {loading ? 'Đang xử lý...' : 'THÊM VÀO VỊ TRÍ'}
        </Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 20,
    backgroundColor: '#fff',
  },
  label: {
    fontWeight: '600',
    fontSize: 16,
    marginBottom: 5,
  },
  input: {
    borderWidth: 1,
    borderColor: '#ccc',
    borderRadius: 8,
    padding: 10,
    marginBottom: 15,
  },
  pickerWrapper: {
    borderWidth: 1,
    borderColor: '#ccc',
    borderRadius: 8,
    marginBottom: 20,
    overflow: 'hidden',
  },
  button: {
    backgroundColor: '#1E88E5',
    padding: 15,
    borderRadius: 8,
    alignItems: 'center',
  },
  buttonText: {
    color: '#fff',
    fontWeight: 'bold',
    fontSize: 16,
  },
});