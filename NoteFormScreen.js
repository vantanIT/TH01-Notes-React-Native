import React, { useState } from 'react';
import { Alert, StyleSheet, Text, TextInput, TouchableOpacity, View } from 'react-native';

export default function NoteFormScreen({ routeParams, onSave, onBack }) {
  const mode = routeParams?.mode || 'add';
  const existingNote = routeParams?.note;

  const [title, setTitle] = useState(existingNote ? existingNote.title : '');
  const [content, setContent] = useState(existingNote ? existingNote.content : '');

  const handleSave = () => {
    if (!title.trim() || !content.trim()) {
      Alert.alert('Lỗi', 'Tiêu đề và nội dung không được để trống!');
      return;
    }

    if (mode === 'edit') {
      onSave({ id: existingNote.id, title, content }, 'edit');
    } else {
      onSave({ id: Date.now().toString(), title, content }, 'add');
    }
  };

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <TouchableOpacity onPress={onBack} style={styles.backButton}>
          <Text style={styles.backButtonText}>← Hủy</Text>
        </TouchableOpacity>
        <Text style={styles.headerTitle}>
          {mode === 'edit' ? 'Sửa Ghi chú' : 'Thêm Ghi chú'}
        </Text>
        <TouchableOpacity style={styles.saveButton} onPress={handleSave}>
          <Text style={styles.saveButtonText}>Lưu</Text>
        </TouchableOpacity>
      </View>

      <View style={styles.formContainer}>
        <Text style={styles.label}>Tiêu đề</Text>
        <TextInput
          style={styles.inputTitle}
          placeholder="Nhập tiêu đề..."
          value={title}
          onChangeText={setTitle}
        />

        <Text style={styles.label}>Nội dung</Text>
        <TextInput
          style={styles.inputContent}
          placeholder="Nhập nội dung ghi chú..."
          value={content}
          onChangeText={setContent}
          multiline={true}
          textAlignVertical="top"
        />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f5f5f5',
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    padding: 16,
    backgroundColor: '#fff',
    borderBottomWidth: 1,
    borderBottomColor: '#e0e0e0',
  },
  backButtonText: {
    color: '#ff5252',
    fontSize: 16,
  },
  headerTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#333',
  },
  saveButton: {
    backgroundColor: '#007AFF',
    paddingVertical: 6,
    paddingHorizontal: 16,
    borderRadius: 6,
  },
  saveButtonText: {
    color: '#fff',
    fontSize: 16,
    fontWeight: 'bold',
  },
  formContainer: {
    padding: 16,
  },
  label: {
    fontSize: 14,
    fontWeight: 'bold',
    color: '#333',
    marginBottom: 6,
    marginTop: 12,
  },
  inputTitle: {
    backgroundColor: '#fff',
    borderWidth: 1,
    borderColor: '#ddd',
    borderRadius: 6,
    padding: 12,
    fontSize: 16,
  },
  inputContent: {
    backgroundColor: '#fff',
    borderWidth: 1,
    borderColor: '#ddd',
    borderRadius: 6,
    padding: 12,
    fontSize: 16,
    height: 150,
  },
});