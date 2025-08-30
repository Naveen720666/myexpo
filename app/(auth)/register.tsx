import { StyleSheet, Text, TextInput, TouchableOpacity, View, ScrollView } from 'react-native';
import React, { useState } from 'react';
import { useTranslation } from "react-i18next";
import { Picker } from '@react-native-picker/picker';
import { router } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';


const Register = () => {
  const { t } = useTranslation();
  const [selectedGender, setSelectedGender] = useState('');
  const [selectedCity, setSelectedCity] = useState('');
  const [selectedRole, setSelectedRole] = useState('');
  const [phone, setPhone] = useState('');
  const [name, setName] = useState('');

  return (
    <ScrollView style={styles.container}>

                <TouchableOpacity onPress={() => router.back()} style={styles.backButton}>
          <Ionicons name="arrow-back" size={24} color="#7B341E" />
        </TouchableOpacity>



      <View style={styles.header}>
        <View style={styles.logoMark}>
          <View style={styles.logoRoof} />
          <View style={styles.logoBody} />
        </View>
        <View>
          <Text style={styles.brandTop}>{t("SmartDesi")}</Text>
          <Text style={styles.brandMain}>{t("Dukan")}</Text>
        </View>
      </View>

      <Text style={styles.tagline}>{t("tagline")}</Text>

      <View style={styles.container1}>
        <TextInput
          placeholder='Enter the Number'
          keyboardType='phone-pad'
          value={phone}
          onChangeText={setPhone}
          style={styles.input}
        />

        <TextInput
          placeholder='Enter Name'
          keyboardType='default'
          value={name}
          onChangeText={setName}
          style={styles.input}
        />

        {/* Gender Picker */}
        <Picker
          selectedValue={selectedGender}
          onValueChange={(value) => setSelectedGender(value)}
          style={styles.picker}
        >
          <Picker.Item label="Select Gender" value="" />
          <Picker.Item label="Male" value="male" />
          <Picker.Item label="Female" value="female" />
          <Picker.Item label="Other" value="other" />
        </Picker>

        {/* City Picker */}
        <Picker
          selectedValue={selectedCity}
          onValueChange={(value) => setSelectedCity(value)}
          style={styles.picker}
        >
          <Picker.Item label="Select City" value="" />
          <Picker.Item label='Jind' value="jind"/>
          <Picker.Item label='Rohtak' value="rohtak"/>
          <Picker.Item label='Hisar' value="hisar"/>
          <Picker.Item label='Bhiwani' value="bhiwani"/>
          <Picker.Item label='Kathal' value="kathal"/>
          <Picker.Item label='Panipat' value="panipat"/>
        </Picker>

        {/* Role Picker */}
        <Picker
          selectedValue={selectedRole}
          onValueChange={(value) => setSelectedRole(value)}
          style={styles.picker}
        >
          <Picker.Item label="Select Role" value="" />
          <Picker.Item label='Admin' value="admin"/>
          <Picker.Item label='User' value="user"/>
        </Picker>

        {/* Submit Button */}
        <TouchableOpacity style={styles.submitButton}
        onPress={() => router.push("/(tabs)/explore")}
        >
          <Text style={styles.submitButtonText} >Submit</Text>
        </TouchableOpacity>
      </View>
    </ScrollView>
  )
}

export default Register;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    // backgroundColor: "#FFF9EE",
    paddingHorizontal: 20,
    paddingTop: 40,
  },
  header: {
    alignSelf: "center",
    flexDirection: "row",
    alignItems: "center",
    gap: 12,
    marginBottom: 20,
  },
  logoMark: {
    width: 50,
    height: 80,
    borderRadius: 12,
    backgroundColor: "#FFEDD1",
    alignItems: "center",
    justifyContent: "center",
  },
  logoRoof: {
    width: 28,
    height: 12,
    backgroundColor: "#A0522D",
    borderTopLeftRadius: 4,
    borderTopRightRadius: 4,
    transform: [{ translateY: -2 }],
  },
  logoBody: {
    width: 24,
    height: 18,
    backgroundColor: "#7B341E",
    borderBottomLeftRadius: 4,
    borderBottomRightRadius: 4,
  },
  brandTop: { fontSize: 22, fontWeight: "700", color: "#7B341E", letterSpacing: 0.3 },
  brandMain: { fontSize: 28, fontWeight: "800", color: "#3B2115", letterSpacing: 0.2 },
  tagline: { marginTop: 8, textAlign: "center", color: "#5C5C5C", fontSize: 16, fontWeight: "600" },

  container1: {
    flex: 1,
    justifyContent: 'flex-start',
    alignItems: 'center',
    padding: 20,
    backgroundColor: '#f2f2f2',
    borderRadius: 12,
    marginTop: 20,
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

  picker: {
    width: '100%',
    height: 50,
    backgroundColor: '#fff',
    borderRadius: 8,
    marginBottom: 12,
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
  backButton: {
  marginRight: 10,
  padding: 4,
  alignSelf: 'center',
},

});
