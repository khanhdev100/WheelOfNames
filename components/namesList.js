// components/NamesList.js
import React from 'react';
import { ScrollView, TouchableOpacity, Text, StyleSheet } from 'react-native';

const NamesList = ({ names, wheelColors, removeName }) => {
  return (
    <ScrollView horizontal style={styles.container}>
      {names.map((name, index) => (
        <TouchableOpacity
          key={index}
          style={[
            styles.nameChip,
            { backgroundColor: wheelColors[index % wheelColors.length] },
          ]}
          onPress={() => removeName(name)}
        >
          <Text style={styles.nameText}>{name}</Text>
          <Text style={styles.removeText}>×</Text>
        </TouchableOpacity>
      ))}
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  container: {
    maxHeight: 50,
    marginBottom: 20,
  },
  nameChip: {
    flexDirection: 'row',
    alignItems: 'center',
    borderRadius: 20,
    paddingHorizontal: 12,
    paddingVertical: 6,
    marginRight: 8,
  },
  nameText: {
    color: 'white',
    fontWeight: 'bold',
    marginRight: 5,
  },
  removeText: {
    color: 'white',
    fontSize: 18,
    fontWeight: 'bold',
  },
});

export default NamesList;