import React, { useState, useEffect } from 'react';
import {
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
  ScrollView,
  Alert,
  KeyboardAvoidingView,
  Platform,
} from 'react-native';
import { Picker } from '@react-native-picker/picker';
import { Stack, useRouter } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';
import AsyncStorage from '@react-native-async-storage/async-storage';

const Register = () => {
  const router = useRouter();

  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [selectedGender, setSelectedGender] = useState('');
  const [selectedCity, setSelectedCity] = useState('');
  const [selectedRole, setSelectedRole] = useState('');

  useEffect(() => {
    const loadUser = async () => {
      try {
        const data = await AsyncStorage.getItem('userProfile');
        if (data) {
          const user = JSON.parse(data);
          setName(user.name || '');
          setPhone(user.phone || '');
          setSelectedGender(user.gender || '');
          setSelectedCity(user.city || '');
          setSelectedRole(user.role || '');
        }
      } catch (error) {
        console.log(error);
      }
    };
    loadUser();
  }, []);

  const handleSubmit = async () => {
    if (!name || !phone || !selectedGender || !selectedCity || !selectedRole) {
      Alert.alert('⚠️ Please fill all fields!');
      return;
    }

    const formData = { name, phone, gender: selectedGender, city: selectedCity, role: selectedRole };

    try {
      await AsyncStorage.setItem('userProfile', JSON.stringify(formData));
      Alert.alert('✅ Success', 'Profile saved successfully');
      router.push('/(tabs)/profile');
    } catch (error) {
      console.log('Error saving profile:', error);
    }
  };

  return (
    <>
      <Stack.Screen options={{ headerShown: false }} />
      <KeyboardAvoidingView
        style={{ flex: 1 }}
        behavior={Platform.OS === 'ios' ? 'padding' : undefined}
      >
        <ScrollView contentContainerStyle={styles.container}>
          {/* Back Button */}
          <TouchableOpacity onPress={() => router.back()} style={styles.backButton}>
            <Ionicons name="arrow-back" size={24} color="#7B341E" />
          </TouchableOpacity>

          {/* Branding Header */}
          <View style={styles.header}>
            <View style={styles.logoMark}>
              <View style={styles.logoRoof} />
              <View style={styles.logoBody} />
            </View>
            <View>
              <Text style={styles.brandTop}>SmartDesi</Text>
              <Text style={styles.brandMain}>Dukan</Text>
            </View>
          </View>

          <Text style={styles.tagline}>India's Own Bazaar</Text>

          {/* Form Card */}
          <View style={styles.formCard}>
            <TextInput
              placeholder="Enter Name"
              value={name}
              onChangeText={setName}
              style={styles.input}
            />

            <TextInput
              placeholder="Enter Phone Number"
              value={phone}
              onChangeText={setPhone}
              keyboardType="phone-pad"
              style={styles.input}
            />

            {/* Gender Picker */}
            <View style={styles.pickerWrapper}>
              <Picker
                selectedValue={selectedGender}
                onValueChange={setSelectedGender}
                style={styles.picker}
              >
                <Picker.Item label="Select Gender" value="" />
                <Picker.Item label="Male" value="Male" />
                <Picker.Item label="Female" value="Female" />
                <Picker.Item label="Other" value="Other" />
              </Picker>
            </View>

            {/* City Picker */}
            <View style={styles.pickerWrapper}>
              <Picker
                selectedValue={selectedCity}
                onValueChange={setSelectedCity}
                style={styles.picker}
              >
                <Picker.Item label="Select City" value="" />
                <Picker.Item label="Delhi" value="Delhi" />
                <Picker.Item label="Mumbai" value="Mumbai" />
                <Picker.Item label="Bangalore" value="Bangalore" />
                <Picker.Item label="Chennai" value="Chennai" />
              </Picker>
            </View>

            {/* Role Picker */}
            <View style={styles.pickerWrapper}>
              <Picker
                selectedValue={selectedRole}
                onValueChange={setSelectedRole}
                style={styles.picker}
              >
                <Picker.Item label="Select Role" value="" />
                <Picker.Item label="User" value="User" />
                <Picker.Item label="Admin" value="Admin" />
              </Picker>
            </View>

            <TouchableOpacity style={styles.submitButton} onPress={handleSubmit}>
              <Text style={styles.submitButtonText}>Submit</Text>
            </TouchableOpacity>
          </View>
        </ScrollView>
      </KeyboardAvoidingView>
    </>
  );
};

export default Register;

const styles = StyleSheet.create({
  container: {
    flexGrow: 1,
    paddingHorizontal: 20,
    paddingTop: 40,
    backgroundColor: '#fff',
  },
  backButton: { marginBottom: 10 },
  header: { flexDirection: 'row', alignItems: 'center', marginBottom: 10 },
  logoMark: {
    width: 50,
    height: 80,
    marginLeft:80,
    backgroundColor: '#FFEDD1',
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 20, // Keep original spacing
  },
  logoRoof: {
    width: 28,
    height: 12,
    backgroundColor: '#A0522D',
    borderTopLeftRadius: 4,
    borderTopRightRadius: 4,
    marginBottom: 4,
  },
  logoBody: {
    width: 24,
    height: 18,
    backgroundColor: '#7B341E',
    borderBottomLeftRadius: 4,
    borderBottomRightRadius: 4,
  },
  brandTop: { fontSize: 22, fontWeight: '700', color: '#7B341E' },
  brandMain: { fontSize: 28, fontWeight: '800', color: '#3B2115' },
  tagline: { textAlign: 'center', color: '#5C5C5C', fontSize: 16, marginBottom: 20 },
  formCard: {
    backgroundColor: '#f2f2f2',
    borderRadius: 12,
    padding: 20,
    alignItems: 'center',
  },
  input: {
    width: '100%',
    borderWidth: 1,
    borderColor: "#ccc",
    borderRadius: 8,
    padding: 12,
    marginBottom: 12,
    backgroundColor: "#fff",
    fontSize: 16,
  },
  pickerWrapper: {
    width: '100%',
    borderWidth: 1,
    borderColor: '#ccc',
    borderRadius: 8,
    marginBottom: 12,
    backgroundColor: '#fff',
  },
  picker: {
    height: 50,
    width: '100%',
  },
  submitButton: {
    width: '100%',
    backgroundColor: '#7B341E',
    paddingVertical: 14,
    borderRadius: 8,
    alignItems: 'center',
    marginTop: 20,
  },
  submitButtonText: {
    color: '#fff',
    fontSize: 18,
    fontWeight: '700',
  },
});
