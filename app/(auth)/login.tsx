import React, { useState } from "react";
import i18n from "../../src/il8n/il8n";
import { useTranslation } from "react-i18next";
import {
  Image,
  Platform,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
  KeyboardAvoidingView,
} from "react-native";
import { useRouter } from "expo-router";
import AsyncStorage from "@react-native-async-storage/async-storage";

const Login = () => {
  const router = useRouter();
  const { t } = useTranslation();

  const [phone, setPhone] = useState("");
  const [otp, setOtp] = useState("");
  const [generatedOtp, setGeneratedOtp] = useState("");
  const [otpSent, setOtpSent] = useState(false);

  // Generate OTP
  const sendOtp = () => {
    if (phone.length !== 10) {
      alert("Enter valid mobile number");
      return;
    }
    const newOtp = Math.floor(1000 + Math.random() * 9000).toString();
    setGeneratedOtp(newOtp);
    setOtpSent(true);
    alert("Your OTP is: " + newOtp); // demo only
  };

  // Verify OTP & Navigate
  const verifyOtp = async () => {
    if (otp === generatedOtp) {
      await AsyncStorage.setItem("isLoggedIn", "true");
      await AsyncStorage.setItem("userPhone", phone);

      // 🔹 Check if user already registered
      const userName = await AsyncStorage.getItem("userName");

      if (userName) {
        // ✅ Existing user → go to home/tabs
        router.replace("/(auth)/register");
      } else {
        // 🆕 New user → go to register
        router.replace("/(auth)/register");
      }
    } else {
      alert("Invalid OTP");
    }
  };

  return (
    <KeyboardAvoidingView
      style={styles.container}
      behavior={Platform.OS === "ios" ? "padding" : undefined}
    >
      {/* Brand Header */}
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

      {/* Tagline */}
      <Text style={styles.tagline}>{t("tagline")}</Text>

      {/* Image */}
      <View style={styles.login}>
        <Image
          source={require("../../assets/images/login.png")}
          style={styles.loginimage}
        />
      </View>

      {/* Phone input (if OTP not sent) */}
      {!otpSent && (
        <>
          <TextInput
            style={styles.input}
            placeholder="Enter Mobile Number"
            keyboardType="phone-pad"
            maxLength={10}
            value={phone}
            onChangeText={(text) => setPhone(text.replace(/\D/g, ""))} // only digits
          />
          <TouchableOpacity style={styles.btn} onPress={sendOtp}>
            <Text style={styles.btnText}>{t("Send OTP")}</Text>
          </TouchableOpacity>
        </>
      )}

      {/* OTP input (if OTP sent) */}
      {otpSent && (
        <>
          <TextInput
            style={styles.input}
            placeholder="Enter OTP"
            keyboardType="number-pad"
            value={otp}
            onChangeText={setOtp}
          />
          <TouchableOpacity style={styles.btn} onPress={verifyOtp}>
            <Text style={styles.btnText}>Verify & Continue</Text>
          </TouchableOpacity>

          {/* Register link (optional extra) */}
          <TouchableOpacity onPress={() => router.push("/(auth)/register")}>
            <Text style={styles.registerLink}>
              Don’t have an account? Register
            </Text>
          </TouchableOpacity>
        </>
      )}
    </KeyboardAvoidingView>
  );
};

export default Login;

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: "#FFF9EE", paddingHorizontal: 20 },
  header: {
    marginTop: 80,
    alignSelf: "center",
    flexDirection: "row",
    alignItems: "center",
    gap: 12,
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
  brandTop: {
    fontSize: 22,
    fontWeight: "700",
    color: "#7B341E",
    letterSpacing: 0.3,
  },
  brandMain: {
    fontSize: 28,
    fontWeight: "800",
    color: "#3B2115",
    letterSpacing: 0.2,
  },
  tagline: {
    marginTop: 16,
    textAlign: "center",
    color: "#5C5C5C",
    fontSize: 16,
    fontWeight: "600",
  },
  loginimage: {
    width: "100%",
    height: "100%",
    resizeMode: "contain",
    marginLeft: "-15%",
  },
  login: { height: "30%", marginVertical: 20 },
  input: {
    borderWidth: 1,
    borderColor: "#ccc",
    borderRadius: 8,
    padding: 12,
    marginBottom: 12,
    backgroundColor: "#fff",
  },
  btn: {
    backgroundColor: "green",
    padding: 15,
    borderRadius: 8,
    alignItems: "center",
    marginBottom: 10,
  },
  btnText: { color: "#fff", fontWeight: "bold" },
  registerLink: {
    color: "blue",
    textAlign: "center",
    marginTop: 10,
    fontWeight: "600",
  },
});
