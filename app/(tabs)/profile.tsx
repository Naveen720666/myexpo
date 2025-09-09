import React, { useEffect, useState } from "react";
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  StyleSheet,
  Alert,
  Image,
  ScrollView,
  ImageBackground,
} from "react-native";
import AsyncStorage from "@react-native-async-storage/async-storage";
import { Picker } from "@react-native-picker/picker";

const BGIMAGE = require("../../assets/images/fristbg.png");

const Profile = () => {
  const [user, setUser] = useState({
    name: "",
    phone: "",
    gender: "Male",
    city: "Delhi",
    role: "User",
  });

  const [editMode, setEditMode] = useState(false);

  // Load data from AsyncStorage
  useEffect(() => {
    const loadUser = async () => {
      const data = await AsyncStorage.getItem("userProfile");
      if (data) setUser(JSON.parse(data));
    };
    loadUser();
  }, []);

  // Save data to AsyncStorage
  const handleUpdate = async () => {
    if (!user.name || !user.phone) {
      Alert.alert("⚠️ Validation", "Name and Phone are required!");
      return;
    }
    try {
      await AsyncStorage.setItem("userProfile", JSON.stringify(user));
      Alert.alert("✅ Updated", "Profile Updated Successfully");
      setEditMode(false); // exit edit mode
    } catch (error) {
      console.log(error);
    }
  };

  return (
    <ImageBackground source={BGIMAGE} style={styles.bg} resizeMode="cover">
      <ScrollView contentContainerStyle={styles.container}>
        {/* Logo */}
        <Image
          source={require("../../assets/images/logo.png")}
          style={styles.logo}
        />

        <Text style={styles.title}>My Profile</Text>

        {/* Name */}
        <TextInput
          placeholder="Enter Name"
          style={[styles.input, editMode && styles.editableInput]}
          value={user.name}
          editable={editMode}
          onChangeText={(text) => setUser({ ...user, name: text })}
        />

        {/* Phone */}
        <TextInput
          placeholder="Enter Phone Number"
          style={[styles.input, editMode && styles.editableInput]}
          value={user.phone}
          keyboardType="numeric"
          maxLength={10}
          editable={editMode}
          onChangeText={(text) => setUser({ ...user, phone: text })}
        />

        {/* Gender */}
        <Text style={styles.label}>Gender</Text>
        <View
          style={[
            styles.pickerWrapper,
            editMode && styles.editablePickerWrapper,
          ]}
        >
          <Picker
            selectedValue={user.gender}
            enabled={editMode}
            onValueChange={(val) => setUser({ ...user, gender: val })}
          >
            <Picker.Item label="Male" value="Male" />
            <Picker.Item label="Female" value="Female" />
            <Picker.Item label="Other" value="Other" />
          </Picker>
        </View>

        {/* City */}
        <Text style={styles.label}>City</Text>
        <View
          style={[
            styles.pickerWrapper,
            editMode && styles.editablePickerWrapper,
          ]}
        >
          <Picker
            selectedValue={user.city}
            enabled={editMode}
            onValueChange={(val) => setUser({ ...user, city: val })}
          >
            <Picker.Item label="Delhi" value="Delhi" />
            <Picker.Item label="Mumbai" value="Mumbai" />
            <Picker.Item label="Bangalore" value="Bangalore" />
            <Picker.Item label="Chennai" value="Chennai" />
          </Picker>
        </View>

        {/* Role */}
        <Text style={styles.label}>Role</Text>
        <View
          style={[
            styles.pickerWrapper,
            editMode && styles.editablePickerWrapper,
          ]}
        >
          <Picker
            selectedValue={user.role}
            enabled={editMode}
            onValueChange={(val) => setUser({ ...user, role: val })}
          >
            <Picker.Item label="User" value="User" />
            <Picker.Item label="Admin" value="Admin" />
          </Picker>
        </View>

        {/* Edit / Save Button */}
        <TouchableOpacity
          style={[
            styles.button,
            { backgroundColor: editMode ? "#28a745" : "#007AFF" },
          ]}
          onPress={() => {
            if (editMode) {
              handleUpdate();
            } else {
              setEditMode(true);
            }
          }}
        >
          <Text style={styles.buttonText}>{editMode ? "Save" : "Edit Profile"}</Text>
        </TouchableOpacity>
      </ScrollView>
    </ImageBackground>
  );
};

export default Profile;

const styles = StyleSheet.create({
  bg: {
    flex: 1,
    width: "100%",
    height: "100%",
  },
  container: {
    flexGrow: 1,
    alignItems: "center",
    padding: 20,
  },
  logo: {
    width: 120,
    height: 120,
    marginBottom: 15,
    resizeMode: "contain",
  },
  title: {
    fontSize: 26,
    fontWeight: "bold",
    marginBottom: 20,
    color: "#222",
  },
  input: {
    borderWidth: 1,
    borderColor: "#ccc",
    borderRadius: 10,
    padding: 12,
    width: "100%",
    marginBottom: 15,
    backgroundColor: "#f5f5f5",
    fontSize: 16,
  },
  editableInput: {
    backgroundColor: "#fff",
    borderColor: "#28a745",
  },
  label: {
    alignSelf: "flex-start",
    marginTop: 10,
    marginBottom: 5,
    fontWeight: "600",
    fontSize: 15,
    color: "#444",
  },
  pickerWrapper: {
    width: "100%",
    borderWidth: 1,
    borderColor: "#ccc",
    borderRadius: 10,
    marginBottom: 15,
    backgroundColor: "#f5f5f5",
    overflow: "hidden",
  },
  editablePickerWrapper: {
    borderColor: "#28a745",
    backgroundColor: "#fff",
  },
  button: {
    padding: 15,
    borderRadius: 10,
    width: "100%",
    alignItems: "center",
    marginTop: 20,
    shadowColor: "#000",
    shadowOpacity: 0.2,
    shadowOffset: { width: 0, height: 2 },
    shadowRadius: 4,
    elevation: 3,
  },
  buttonText: { color: "#fff", fontSize: 16, fontWeight: "bold" },
});
