 import React, { useContext, useEffect, useState } from 'react';
import { View, Text, TextInput, TouchableOpacity, StyleSheet, Alert } from 'react-native';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { ProfileContext } from '../App';

export default function ProfileScreen({ navigation }) {
  const { profile, setProfile } = useContext(ProfileContext);
  const [form, setForm] = useState(profile || { name: '', email: '', phone: '' });

  useEffect(() => {
    navigation.setOptions({ headerBackTitle: 'Back' });
  }, [navigation]);

  const save = async () => {
    await AsyncStorage.setItem('profile', JSON.stringify(form));
    setProfile(form);
    Alert.alert('Saved', 'Your profile has been updated.');
  };

  const logout = async () => {
    await AsyncStorage.multiRemove(['profile', 'hasOnboarded']);
    setProfile(null);
    navigation.reset({ index: 0, routes: [{ name: 'Onboarding' }] });
  };

  const set = (k, v) => setForm(prev => ({ ...prev, [k]: v }));

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Your Profile</Text>
      <TextInput style={styles.input} placeholder="Full name" value={form.name} onChangeText={t => set('name', t)} />
      <TextInput style={styles.input} placeholder="Email" value={form.email} onChangeText={t => set('email', t)} keyboardType="email-address" autoCapitalize="none" />
      <TextInput style={styles.input} placeholder="Phone" value={form.phone} onChangeText={t => set('phone', t)} keyboardType="phone-pad" />

      <TouchableOpacity onPress={save} style={[styles.btn, { backgroundColor: '#1e90ff' }]}>
        <Text style={styles.btnText}>Save Changes</Text>
      </TouchableOpacity>

      <TouchableOpacity onPress={logout} style={[styles.btn, { backgroundColor: '#ef4444', marginTop: 8 }]}>
        <Text style={styles.btnText}>Log out</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 16 },
  title: { fontSize: 22, fontWeight: '700', marginBottom: 12 },
  input: { borderWidth: 1, borderColor: '#ddd', borderRadius: 12, padding: 12, marginBottom: 12 },
  btn: { padding: 14, borderRadius: 12, alignItems: 'center' },
  btnText: { color: 'white', fontWeight: '700' },
});