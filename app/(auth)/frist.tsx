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
import { useRouter } from "expo-router";

// Background image
const BGIMAGE =  require("../../assets/images/images.jpeg"); // 🔧 replace with your image
// Illustration image
const ILLUSTRATION = require("../../assets/images/frist-remove.png");

const First = () => {
  const router = useRouter();

  return (
    <ImageBackground
      source={BGIMAGE}
      style={styles.container}
      resizeMode="cover"
    >
      <StatusBar 
    //   barStyle="light-content"
       />
      <SafeAreaView style={styles.overlay}>
        {/* Brand Header */}
        <View style={styles.header}>
          <View style={styles.logoMark}>
            {/* <View style={styles.logoRoof} />
            <View style={styles.logoBody} /> */}
            <Image source={require("../../assets/images/frist2.png")} style={styles.iconimage}/>
          </View>
          <View>
            <Text style={styles.brandTop}>SmartDesi</Text>
            <Text style={styles.brandMain}>Dukan</Text>
          </View>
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
  );
};

export default First;

const styles = StyleSheet.create({
  container: { flex: 1,
    width:"100%",
    height:"100%",
    overflow:"hidden"
   },

  overlay: {
    flex: 1,
    // backgroundColor: "rgba(194, 79, 79, 0.3)", // dark overlay so text is visible
  },

  header: {
    marginTop: 44,
    alignSelf: "center",
    flexDirection: "row",
    alignItems: "center",
    // padding:30,
    
    gap: 12,
  },

  logoMark: {
    width: 114,
    height: 114,
    borderRadius: 10,
    // backgroundColor: "#FFEDD1",
    alignItems: "center",
    justifyContent: "center",
  },
  iconimage:{
      height:"100%",
      width:"110%",
    
  },
  logoRoof: {
    width: 26,
    height: 10,
    backgroundColor: "#A0522D",
    borderTopLeftRadius: 4,
    borderTopRightRadius: 4,
    transform: [{ translateY: -2 }],
  },
  logoBody: {
    width: 22,
    height: 16,
    backgroundColor: "#7B341E",
    borderBottomLeftRadius: 3,
    borderBottomRightRadius: 3,
  },

  brandTop: {
    fontSize: 22,
    fontWeight: "700",
    color: "#fff", // white on dark bg
    letterSpacing: 0.3,
  },
  brandMain: {
    fontSize: 38,
    fontWeight: "800",
    color: "#fff",
    letterSpacing: 0.2,
  },

  tagline: {
    marginTop: 8,
    textAlign: "center",
    color: "#fff",
    fontSize: 14,
    fontWeight: "600",
  },
  taglineAccent: { color: "#FFD700" },

  artWrap: {
    marginTop: 68,
    alignItems: "center",
    justifyContent: "center",
    // paddingHorizontal: -74,
    width:"100%",
    // backgroundColor:"red",
  },
  art: { width: "100%", height: 380, borderRadius: 24 },

  ctaArea: { marginTop: 0, paddingHorizontal: 24, gap: 12 },

  startBtn: {
    backgroundColor: "#FFB000",
    borderRadius: 12,
    paddingVertical: 16,
    marginTop:16,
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
