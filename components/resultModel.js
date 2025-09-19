// components/ResultModal.js
import React from 'react';
import { Modal, View, Text, TouchableOpacity, StyleSheet } from 'react-native';

const ResultModal = ({ visible, result, onKeep, onRemove }) => {
  return (
    <Modal visible={visible} transparent={true} animationType="fade">
      <View style={styles.modalOverlay}>
        <View style={styles.resultModal}>
          <Text style={styles.resultTitle}>🎉 Kết quả 🎉</Text>
          <Text style={styles.resultName}>{result}</Text>
          <View style={styles.resultButtons}>
            <TouchableOpacity
              style={[styles.resultButton, styles.keepButton]}
              onPress={onKeep}
            >
              <Text style={styles.resultButtonText}>Giữ lại</Text>
            </TouchableOpacity>
            <TouchableOpacity
              style={[styles.resultButton, styles.removeButton]}
              onPress={onRemove}
            >
              <Text style={styles.resultButtonText}>Xóa & Quay tiếp</Text>
            </TouchableOpacity>
          </View>
        </View>
      </View>
    </Modal>
  );
};

const styles = StyleSheet.create({
  modalOverlay: {
    flex: 1,
    backgroundColor: 'rgba(0, 0, 0, 0.5)',
    justifyContent: 'center',
    alignItems: 'center',
  },
  resultModal: {
    backgroundColor: 'white',
    borderRadius: 20,
    padding: 30,
    alignItems: 'center',
    minWidth: 280,
  },
  resultTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    marginBottom: 15,
    color: '#333',
  },
  resultName: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#FF6B6B',
    marginBottom: 25,
    textAlign: 'center',
  },
  resultButtons: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    width: '100%',
  },
  resultButton: {
    borderRadius: 10,
    paddingHorizontal: 20,
    paddingVertical: 12,
    minWidth: 100,
  },
  keepButton: {
    backgroundColor: '#4ECDC4',
    marginRight: 10,
  },
  removeButton: {
    backgroundColor: '#FF6B6B',
    marginLeft: 10,
  },
  resultButtonText: {
    color: 'white',
    fontWeight: 'bold',
    textAlign: 'center',
  },
});

export default ResultModal;