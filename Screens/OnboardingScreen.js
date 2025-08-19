 import React, { useContext, useState, useMemo } from 'react';
import { View, Text, TextInput, TouchableOpacity, StyleSheet, KeyboardAvoidingView, Platform } from 'react-native';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { ProfileContext } from '../App';

export default function OnboardingScreen({ navigation }) {
  const { setProfile } = useContext(ProfileContext);
  const [form, setForm] = useState({ name: '', email: '', phone: '' });

  const valid = useMemo(() => {
    const emailOk = /\S+@\S+\.\S+/.test(form.email);
    const phoneOk = form.phone.trim().length >= 7;
    return form.name.trim() && emailOk && phoneOk;
  }, [form]);

  const onNext = async () => {
    const data = { ...form };
    await AsyncStorage.setItem('profile', JSON.stringify(data));
    await AsyncStorage.setItem('hasOnboarded', 'true');
    setProfile(data);
    navigation.replace('Home');
  };

  const set = (k, v) => setForm(prev => ({ ...prev, [k]: v }));

  return (
    <KeyboardAvoidingView behavior={Platform.OS === 'ios' ? 'padding' : undefined} style={styles.container}>
      <Text style={styles.title}>Welcome to Your Restaurant App 🍽️</Text>
      <Text style={styles.subtitle}>Let’s set up your profile to personalize your experience.</Text>

      <TextInput
        style={styles.input}
        placeholder="Full name"
        value={form.name}
        onChangeText={t => set('name', t)}
      />
      <TextInput
        style={styles.input}
        placeholder="Email"
        keyboardType="email-address"
        autoCapitalize="none"
        value={form.email}
        onChangeText={t => set('email', t)}
      />
      <TextInput
        style={styles.input}
        placeholder="Phone"
        keyboardType="phone-pad"
        value={form.phone}
        onChangeText={t => set('phone', t)}
      />

      <TouchableOpacity
        accessibilityRole="button"
        onPress={onNext}
        disabled={!valid}
        style={[styles.btn, { opacity: valid ? 1 : 0.5 }]}
      >
        <Text style={styles.btnText}>Next</Text>
      </TouchableOpacity>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 24, justifyContent: 'center' },
  title: { fontSize: 26, fontWeight: '700', marginBottom: 8, textAlign: 'center' },
  subtitle: { fontSize: 14, color: '#555', marginBottom: 20, textAlign: 'center' },
  input: {
    borderWidth: 1, borderColor: '#ddd', borderRadius: 12, padding: 12, marginBottom: 12,
  },
  btn: { backgroundColor: '#1e90ff', padding: 14, borderRadius: 12, alignItems: 'center', marginTop: 8 },
  btnText: { color: 'white', fontWeight: '700', fontSize: 16 },
});