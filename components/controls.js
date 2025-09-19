// components/Controls.js
import React from 'react';
import { View, TouchableOpacity, Text, StyleSheet } from 'react-native';

const Controls = ({ isSpinning, onSpin, onColorPicker }) => {
  return (
    <View style={styles.container}>
      <TouchableOpacity
        style={[styles.spinButton, { opacity: isSpinning ? 0.5 : 1 }]}
        onPress={onSpin}
        disabled={isSpinning}
      >
        <Text style={styles.spinButtonText}>
          {isSpinning ? 'Đang quay...' : 'QUAY'}
        </Text>
      </TouchableOpacity>

      <TouchableOpacity
        style={styles.colorButton}
        onPress={onColorPicker}
      >
        <Text style={styles.buttonText}>Đổi màu</Text>
      </TouchableOpacity>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    marginTop: 20,
  },
  spinButton: {
    backgroundColor: '#FF6B6B',
    borderRadius: 50,
    paddingHorizontal: 40,
    paddingVertical: 15,
  },
  spinButtonText: {
    color: 'white',
    fontSize: 18,
    fontWeight: 'bold',
  },
  colorButton: {
    backgroundColor: '#96CEB4',
    borderRadius: 8,
    paddingHorizontal: 20,
    paddingVertical: 15,
  },
  buttonText: {
    color: 'white',
    fontWeight: 'bold',
  },
});

export default Controls;