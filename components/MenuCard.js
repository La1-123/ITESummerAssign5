 import React from 'react';
import { View, Text, Image, TouchableOpacity, StyleSheet } from 'react-native';

export default function MenuCard({ item }) {
  return (
    <TouchableOpacity style={styles.card}>
      <Image source={{ uri: item.image }} style={styles.image} />
      <View style={{ flex: 1 }}>
        <Text style={styles.name}>{item.name}</Text>
        <Text numberOfLines={2} style={styles.desc}>{item.description}</Text>
        <Text style={styles.price}>${item.price.toFixed(2)}</Text>
      </View>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  card: {
    flexDirection: 'row', gap: 12, padding: 12, marginBottom: 12,
    borderWidth: 1, borderColor: '#eee', borderRadius: 14, backgroundColor: 'white',
  },
  image: { width: 86, height: 86, borderRadius: 10, backgroundColor: '#f3f4f6' },
  name: { fontWeight: '700', marginBottom: 2 },
  desc: { color: '#555', marginBottom: 6 },
  price: { fontWeight: '700' },
});