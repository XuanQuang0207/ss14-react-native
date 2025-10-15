import React from 'react';
import { StyleSheet, Text, TouchableOpacity, View } from 'react-native';

type PositionItemProps = {
  name: string;
  active: boolean;
  onEdit: () => void;
  onDelete: () => void;
};

export default function PositionItem({ name, active, onEdit, onDelete }: PositionItemProps) {
  return (
    <View style={styles.item}>
      <Text style={styles.title}>{name}</Text>
      <View style={styles.statusContainer}>
        <Text style={[styles.status, { backgroundColor: active ? '#4CAF50' : '#E53935' }]}>
          {active ? 'Đang hoạt động' : 'Ngừng hoạt động'}
        </Text>
      </View>
      <View style={styles.actions}>
        <TouchableOpacity onPress={onEdit}>
          <Text style={styles.edit}>✏️</Text>
        </TouchableOpacity>
        <TouchableOpacity onPress={onDelete}>
          <Text style={styles.delete}>🗑️</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  item: {
    backgroundColor: '#fff',
    marginVertical: 5,
    marginHorizontal: 10,
    padding: 15,
    borderRadius: 10,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    shadowColor: '#000',
    shadowOpacity: 0.1,
    shadowRadius: 5,
    elevation: 2,
  },
  title: { fontWeight: 'bold', flex: 1 },
  statusContainer: { marginHorizontal: 10 },
  status: { color: '#fff', padding: 5, borderRadius: 5 },
  actions: { flexDirection: 'row', gap: 10 },
  edit: { fontSize: 18 },
  delete: { fontSize: 18 },
});