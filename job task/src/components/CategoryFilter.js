import React from 'react';
import { View, StyleSheet } from 'react-native';
import { Picker } from '@react-native-picker/picker';

export default function CategoryFilter({ categories = [], value = 'all', onChange }) {
  return (
    <View style={styles.wrap}>
      <Picker
        selectedValue={value}
        onValueChange={onChange}
      >
        <Picker.Item label="All categories" value="all" />
        {categories.map((c) => (
          <Picker.Item key={c} label={capitalize(c)} value={c} />
        ))}
      </Picker>
    </View>
  );
}

function capitalize(s='') {
  return s.charAt(0).toUpperCase() + s.slice(1);
}

const styles = StyleSheet.create({
  wrap: {
    marginHorizontal: 12,
    marginTop: 8,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: '#E5E7EB',
    backgroundColor: 'white'
  }
});
