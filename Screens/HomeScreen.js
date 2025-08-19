 import React, { useContext, useMemo, useState } from 'react';
import { View, Text, TextInput, FlatList, TouchableOpacity, StyleSheet } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { ProfileContext } from '../App';
import { MENU_ITEMS, CATEGORIES } from '../data/menu';
import MenuCard from '../components/MenuCard';
import CategoryPills from '../components/CategoryPills';

export default function HomeScreen({ navigation }) {
  const { profile } = useContext(ProfileContext);
  const [query, setQuery] = useState('');
  const [activeCat, setActiveCat] = useState('All');

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return MENU_ITEMS.filter(item => {
      const catOk = activeCat === 'All' || item.category === activeCat;
      const textOk =
        !q ||
        item.name.toLowerCase().includes(q) ||
        item.description.toLowerCase().includes(q);
      return catOk && textOk;
    });
  }, [query, activeCat]);

  return (
    <View style={{ flex: 1 }}>
      {/* Header / Nav */}
      <View style={styles.header}>
        <Text style={styles.brand}>Downtown Eats</Text>
        <TouchableOpacity onPress={() => navigation.navigate('Profile')}>
          <Ionicons name="person-circle-outline" size={28} />
        </TouchableOpacity>
      </View>

      {/* Hero */}
      <View style={styles.hero}>
        <Text style={styles.heroTitle}>Good {greeting()}, {profile?.name || 'Guest'}!</Text>
        <Text style={styles.heroText}>
          A cozy spot for delicious starters, hearty mains, sweet desserts, and chef specials.
        </Text>
        <View style={styles.searchRow}>
          <Ionicons name="search-outline" size={18} />
          <TextInput
            placeholder="Search dishes…"
            style={styles.searchInput}
            value={query}
            onChangeText={setQuery}
          />
        </View>
      </View>

      {/* Category pills */}
      <CategoryPills
        categories={['All', ...CATEGORIES]}
        active={activeCat}
        onChange={setActiveCat}
      />

      {/* Menu list */}
      <FlatList
        data={filtered}
        keyExtractor={item => item.id}
        contentContainerStyle={{ padding: 16, paddingBottom: 40 }}
        renderItem={({ item }) => <MenuCard item={item} />}
        ListEmptyComponent={
          <Text style={{ textAlign: 'center', padding: 24, color: '#777' }}>
            No dishes match your search.
          </Text>
        }
      />
    </View>
  );
}

function greeting() {
  const h = new Date().getHours();
  if (h < 12) return 'morning';
  if (h < 18) return 'afternoon';
  return 'evening';
}

const styles = StyleSheet.create({
  header: {
    paddingHorizontal: 16, paddingTop: 14, paddingBottom: 10,
    flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center',
    borderBottomWidth: 1, borderBottomColor: '#eee',
  },
  brand: { fontSize: 18, fontWeight: '700' },
  hero: { padding: 16, gap: 8 },
  heroTitle: { fontSize: 22, fontWeight: '700' },
  heroText: { color: '#444' },
  searchRow: {
    marginTop: 6, flexDirection: 'row', alignItems: 'center',
    gap: 8, borderWidth: 1, borderColor: '#ddd', borderRadius: 12, paddingHorizontal: 12,
  },
  searchInput: { flex: 1, height: 40 },
});