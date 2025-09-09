// app/(auth)/frist.tsx
import { Stack, useRouter } from "expo-router";
import React from "react";
import {
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
  Image,
  ImageBackground,
} from "react-native";
import { StatusBar } from "expo-status-bar";
import { SafeAreaView } from "react-native-safe-area-context";

// Background image
const BGIMAGE = require("../../assets/images/fristbg.png");
// Illustration image
const ILLUSTRATION = require("../../assets/images/frist3.png");

const First = () => {
  const router = useRouter();

  return (
    <>
      {/* 🔥 This removes the default navigation header */}
      <Stack.Screen options={{ headerShown: false }} />

      <ImageBackground
        source={BGIMAGE}
        style={styles.container}
        resizeMode="cover"
      >
        {/* 🔥 Hide OS status bar */}
        {/* <StatusBar hidden /> */}
        <SafeAreaView style={styles.overlay}>
          {/* Brand Header */}
          <View style={styles.header}>
            <View style={styles.logoMark}>
              <Image
                source={require("../../assets/images/logo.png")}
                style={styles.iconimage}
              />
            </View>
            {/* <View>
              <Text style={styles.brandTop}>SmartDesi</Text>
              <Text style={styles.brandMain}>Dukan</Text>
            </View> */}
          </View>

          {/* Tagline */}
          <Text style={styles.tagline}>
            Bharat ka <Text style={styles.taglineAccent}>Apna Bazaar</Text>
          </Text>

          {/* Illustration */}
          <View style={styles.artWrap}>
            <Image
              source={ILLUSTRATION}
              resizeMode="contain"
              style={styles.art}
              accessible
              accessibilityLabel="Welcome illustration"
            />
          </View>

          {/* CTA Section */}
          <View style={styles.ctaArea}>
            <TouchableOpacity
              accessibilityRole="button"
              style={styles.startBtn}
              activeOpacity={0.9}
              onPress={() => router.push("/(auth)/wellcome")}
            >
              <Text style={styles.startText}>Start</Text>
            </TouchableOpacity>
          </View>
        </SafeAreaView>
      </ImageBackground>
    </>
  );
};

export default First;

const styles = StyleSheet.create({
  container: { flex: 1, width: "100%", height: "100%", overflow: "hidden" },

  overlay: {
    flex: 1,
  },

  header: {
    marginTop: 44,
    alignSelf: "center",
    flexDirection: "row",
    alignItems: "center",
    gap: 12,
  },

  logoMark: {
    width: 140,
    height: 114,
    borderRadius: 10,
    alignItems: "center",
    justifyContent: "center",
  },

  iconimage: {
    height: "100%",
    width: "110%",
  },

  brandTop: {
    fontSize: 22,
    fontWeight: "700",
    color: "#fff",
    letterSpacing: 0.3,
  },
  brandMain: {
    fontSize: 38,
    fontWeight: "800",
    color: "#fff",
    letterSpacing: 0.2,
  },

  tagline: {
    // marginTop: 8,
    textAlign: "center",
    color: "#fff",
    fontSize: 14,
    fontWeight: "600",
  },
  taglineAccent: { color: "#a7a195ff" },

  artWrap: {
    // marginTop: 68,
    alignItems: "center",
    justifyContent: "center",
    width: "100%",
  },
  art: { width: "100%", height: 380, borderRadius: 24 },

  ctaArea: { marginTop: 0, paddingHorizontal: 24, gap: 12 },

  startBtn: {
    backgroundColor: "#FFB000",
    borderRadius: 12,
    paddingVertical: 16,
    marginTop: 16,
    alignItems: "center",
    shadowColor: "#000",
    shadowOpacity: 0.08,
    shadowRadius: 8,
    elevation: 2,
  },
  startText: {
    color: "#1a1a1a",
    fontSize: 16,
    fontWeight: "800",
    letterSpacing: 0.3,
  },
});
