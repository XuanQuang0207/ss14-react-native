import { Picker } from '@react-native-picker/picker';
import axios from 'axios';
import { useLocalSearchParams, useRouter } from 'expo-router';
import React, { useEffect, useState } from 'react';
import {
    ActivityIndicator,
    Alert,
    StyleSheet,
    Text,
    TextInput,
    TouchableOpacity,
    View,
} from 'react-native';

interface Position {
  id: number;
  positionName: string;
  positionStatus: string;
  description: string;
}

export default function EditPositionScreen() {
  const { id } = useLocalSearchParams();
  const router = useRouter();

  const [position, setPosition] = useState<Position | null>(null);
  const [positionName, setPositionName] = useState('');
  const [description, setDescription] = useState('');
  const [positionStatus, setPositionStatus] = useState('ACTIVE');
  const [loading, setLoading] = useState(true);
  const [updating, setUpdating] = useState(false);

  useEffect(() => {
    const fetchPosition = async () => {
      try {
        const token = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.test.reactnative.example.to23412';
        const response = await axios.get(
          `https://nest-api-public.ixe-agent.io.vn/api/v1/positions/${id}`,
          {
            headers: {
              Authorization: `Bearer ${token}`,
            },
          }
        );
        const data = response.data.data;
        setPosition(data);
        setPositionName(data.positionName);
        setDescription(data.description);
        setPositionStatus(data.positionStatus);
      } catch (error) {
        console.log('Lỗi khi lấy dữ liệu vị trí:', error);
        setPosition(null);
      } finally {
        setLoading(false);
      }
    };

    if (id) fetchPosition();
  }, [id]);

  const handleUpdate = async () => {
    if (!positionName.trim()) {
      Alert.alert('Lỗi', 'Tên vị trí không được để trống');
      return;
    }

    if (!positionStatus.trim()) {
      Alert.alert('Lỗi', 'Trạng thái không được để trống');
      return;
    }

    try {
      setUpdating(true);
      const token = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.test.reactnative.example.to23412';
      const response = await axios.put(
        `https://nest-api-public.ixe-agent.io.vn/api/v1/positions/${id}`,
        {
          positionName,
          positionStatus,
          description,
        },
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );

      if (response.data.statusCode === 200) {
        Alert.alert('Thành công', 'Cập nhật vị trí thành công');
        router.push('/positions'); 
      }
    } catch (error: any) {
      console.log('Lỗi khi cập nhật:', error);
      Alert.alert('Thất bại', 'Không thể cập nhật vị trí. Vui lòng thử lại.');
    } finally {
      setUpdating(false);
    }
  };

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
      <Text style={styles.label}>Tên vị trí</Text>
      <TextInput
        style={styles.input}
        placeholder="Nhập tên vị trí"
        value={positionName}
        onChangeText={setPositionName}
      />

      <Text style={styles.label}>Mô tả</Text>
      <TextInput
        style={styles.input}
        placeholder="Nhập mô tả"
        value={description}
        onChangeText={setDescription}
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
        style={styles.button}
        onPress={handleUpdate}
        disabled={updating}
      >
        <Text style={styles.buttonText}>
          {updating ? 'Đang cập nhật...' : 'CẬP NHẬT'}
        </Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
    padding: 16,
  },
  label: {
    fontSize: 16,
    marginTop: 10,
  },
  input: {
    borderWidth: 1,
    borderColor: '#ccc',
    borderRadius: 8,
    padding: 10,
    marginTop: 5,
  },
  pickerWrapper: {
    borderWidth: 1,
    borderColor: '#ccc',
    borderRadius: 8,
    marginTop: 5,
    marginBottom: 20,
  },
  button: {
    backgroundColor: '#007AFF',
    padding: 14,
    borderRadius: 8,
    alignItems: 'center',
    marginTop: 8,
  },
  buttonText: {
    color: '#fff',
    fontWeight: 'bold',
    fontSize: 16,
  },
  notFoundText: {
    color: 'red',
    fontSize: 16,
  },
  center: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
});