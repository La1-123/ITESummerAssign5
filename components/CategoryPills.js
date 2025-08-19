 import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet, ScrollView } from 'react-native';

export default function CategoryPills({ categories, active, onChange }) {
  return (
    <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={styles.row}>
      {categories.map(cat => {
        const selected = active === cat;
        return (
          <TouchableOpacity
            key={cat}
            onPress={() => onChange(cat)}
            style={[styles.pill, selected && styles.pillActive]}
          >
            <Text style={[styles.text, selected && styles.textActive]}>{cat}</Text>
          </TouchableOpacity>
        );
      })}
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  row: { paddingHorizontal: 12, gap: 8, paddingBottom: 8 },
  pill: { paddingHorizontal: 12, paddingVertical: 8, borderRadius: 999, borderWidth: 1, borderColor: '#ddd' },
  pillActive: { backgroundColor: '#1e90ff', borderColor: '#1e90ff' },
  text: { color: '#222', fontWeight: '600' },
  textActive: { color: 'white' },
});