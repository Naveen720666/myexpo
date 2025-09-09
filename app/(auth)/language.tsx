import React from "react";
import { View, Text, TouchableOpacity, StyleSheet, FlatList } from "react-native";
import { setAppLanguage } from "../../src/il8n/il8n";
import { useRouter } from "expo-router";

const LANGUAGES = [
  { code: "en", label: "English" },
  { code: "hi", label: "हिंदी" },
  { code: "ta", label: "தமிழ்" },
  { code: "te", label: "తెలుగు" },
];

export default function LanguageSelect() {
  const router = useRouter();

  const selectLang = async (code: string) => {
    await setAppLanguage(code);
    router.replace("/login");
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Choose Language</Text>
      <FlatList
        data={LANGUAGES}
        keyExtractor={(item) => item.code}
        renderItem={({ item }) => (
          <TouchableOpacity
            style={styles.langBtn}
            onPress={() => selectLang(item.code)}
          >
            <Text style={styles.langText}>{item.label}</Text>
          </TouchableOpacity>
        )}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, alignItems: "center", justifyContent: "center" },
  title: { fontSize: 24, marginBottom: 20 },
  langBtn: { padding: 12, backgroundColor: "#ddd", marginVertical: 8, borderRadius: 6 },
  langText: { fontSize: 18 },
});
