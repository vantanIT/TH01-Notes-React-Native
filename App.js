import React, { useState } from 'react';
import { SafeAreaView, StatusBar, StyleSheet } from 'react-native';

import NoteDetailScreen from './src/screens/NoteDetailScreen';
import NoteFormScreen from './src/screens/NoteFormScreen';
import NotesListScreen from './src/screens/NotesListScreen';

export default function App() {
  // Trạng thái danh sách ghi chú ban đầu
  const [notes, setNotes] = useState([
    { id: '1', title: 'Học React Native', content: 'Tìm hiểu về useState và cách phân chia component trong React Native.' },
    { id: '2', title: 'Mua sắm', content: 'Mua sữa, trứng và rau củ quả ở siêu thị vào chiều nay.' },
  ]);

  // Quản lý màn hình hiện tại: 'List' | 'Detail' | 'Form'
  const [currentScreen, setCurrentScreen] = useState('List');

  // Lưu tham số truyền qua lại giữa các màn hình (ví dụ: note được chọn)
  const [routeParams, setRouteParams] = useState(null);

  // Hàm điều hướng tùy chỉnh
  const navigateTo = (screenName, params = null) => {
    setCurrentScreen(screenName);
    setRouteParams(params);
  };

  // Thêm hoặc Sửa ghi chú
  const handleSaveNote = (noteData, mode) => {
    if (mode === 'edit') {
      setNotes(notes.map(item => item.id === noteData.id ? noteData : item));
    } else {
      setNotes([noteData, ...notes]);
    }
    navigateTo('List');
  };

  // Xóa ghi chú
  const handleDeleteNote = (id) => {
    setNotes(notes.filter(item => item.id !== id));
  };

  // Render màn hình tương ứng dựa vào state currentScreen
  const renderScreen = () => {
    switch (currentScreen) {
      case 'List':
        return (
          <NotesListScreen
            notes={notes}
            onNavigate={navigateTo}
            onDeleteNote={handleDeleteNote}
          />
        );
      case 'Detail':
        return (
          <NoteDetailScreen
            routeParams={routeParams}
            onNavigate={navigateTo}
            onBack={() => navigateTo('List')}
          />
        );
      case 'Form':
        return (
          <NoteFormScreen
            routeParams={routeParams}
            onSave={handleSaveNote}
            onBack={() => navigateTo('List')}
          />
        );
      default:
        return (
          <NotesListScreen
            notes={notes}
            onNavigate={navigateTo}
            onDeleteNote={handleDeleteNote}
          />
        );
    }
  };

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar barStyle="dark-content" backgroundColor="#fff" />
      {renderScreen()}
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
  },
});