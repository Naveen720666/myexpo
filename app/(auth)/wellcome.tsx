import React, { useMemo, useState } from "react";
import {
  View,
  Text,
  Image,
  StyleSheet,
  TouchableOpacity,
  Modal,
  Pressable,
  StatusBar,
  FlatList,
} from "react-native";
import { LinearGradient } from "expo-linear-gradient";
import { Stack, useRouter } from "expo-router";
import { useTranslation } from "react-i18next";
import i18n from "../../src/il8n/il8n"; // 👈 your i18n config

// ✅ Strongly typed languages
type LangCode = "en" | "hi" | "ta";

const LANGUAGES: { code: LangCode; label: string }[] = [
  { code: "en", label: "English" },
  { code: "hi", label: "हिन्दी" },
  { code: "ta", label: "தமிழ்" },
];

// const ILLUSTRATION ={require("../../assets/images/welcome.png")};

type LanguageSelectProps = {
  value: LangCode;
  onChange: (code: LangCode) => void;
};

function LanguageSelect({ value, onChange }: LanguageSelectProps) {
  const [open, setOpen] = useState(false);
  const current = useMemo(
    () => LANGUAGES.find((l) => l.code === value)?.label ?? "Select Language",
    [value]
  );
  const { t } = useTranslation();

  return (
    <>
      <Stack.Screen options={{ headerShown: false }} />

      <Pressable onPress={() => setOpen(true)} style={styles.select}>
        <Text style={styles.selectText}>{current}</Text>
        <Text style={styles.chevron}>▾</Text>
      </Pressable>

      <Modal transparent animationType="fade" visible={open}>
        <Pressable style={styles.modalBackdrop} onPress={() => setOpen(false)}>
          <View />
        </Pressable>
        <View style={styles.modalCard}>
          <Text style={styles.modalTitle}>{t("chooseLang")}</Text>
          <FlatList
            data={LANGUAGES}
            keyExtractor={(item) => item.code}
            renderItem={({ item }) => (
              <Pressable
                onPress={() => {
                  onChange(item.code);
                  i18n.changeLanguage(item.code); // ✅ apply new lang
                  setOpen(false);
                }}
                style={styles.langItem}
              >
                <Text style={styles.langLabel}>{item.label}</Text>
                {item.code === value ? (
                  <Text style={styles.langCheck}>✓</Text>
                ) : null}
              </Pressable>
            )}
          />
        </View>
      </Modal>
    </>
  );
}

export default function WelcomeScreen() {
  const [lang, setLang] = useState<LangCode>("en"); // ✅ typed state
  const router = useRouter();
  const { t } = useTranslation();

  return (
    <>
      <LinearGradient
        colors={["#FFF6E5", "#FFF2D6", "#FFF9EE"]}
        style={styles.container}
      >
        <StatusBar barStyle="dark-content" />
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

        <View style={styles.artWrap}>
          <Image
            source={require("../../assets/images/Welcome.png")}

            resizeMode="contain" style={styles.art} />
        </View>

        <View style={styles.ctaArea}>
          <LanguageSelect value={lang} onChange={setLang} />
          <TouchableOpacity
            style={styles.startBtn}
            onPress={() => router.push("/(auth)/login")}
          >
            <Text style={styles.startText}>{t("start")}</Text>
          </TouchableOpacity>
        </View>
      </LinearGradient>
    </>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1 },
  header: {
    marginTop: 64,
    alignSelf: "center",
    flexDirection: "row",
    alignItems: "center",
    gap: 12,
  },
  logoMark: {
    width: 44,
    height: 44,
    borderRadius: 10,
    backgroundColor: "#FFEDD1",
    alignItems: "center",
    justifyContent: "center",
  },
  logoRoof: {
    width: 26,
    height: 10,
    backgroundColor: "#A0522D",
    borderTopLeftRadius: 4,
    borderTopRightRadius: 4,
  },
  logoBody: { width: 22, height: 16, backgroundColor: "#7B341E" },
  brandTop: { fontSize: 22, fontWeight: "700", color: "#7B341E" },
  brandMain: { fontSize: 28, fontWeight: "800", color: "#3B2115" },
  tagline: {
    marginTop: 8,
    textAlign: "center",
    color: "#5C5C5C",
    fontSize: 14,
    fontWeight: "600",
  },
  taglineAccent: { color: "#B91C1C" },
  artWrap: {
    marginTop: 28,
    alignItems: "center",
    justifyContent: "center",
    paddingHorizontal: 24,
    // backgroundColor: "red",
    height: "40%",
  },
  art: { width: "100%", height:'200%',marginTop: 78, },
  ctaArea: { marginTop: 36, paddingHorizontal: 24, gap: 12 },
  select: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    backgroundColor: "#FFC32A",
    borderRadius: 12,
    padding: 14,
  },
  selectText: { color: "#1c1c1c", fontSize: 16, fontWeight: "700" },
  chevron: { color: "#1c1c1c", fontSize: 18 },
  startBtn: {
    backgroundColor: "#FFB000",
    borderRadius: 12,
    paddingVertical: 16,
    alignItems: "center",
  },
  startText: { color: "#1a1a1a", fontSize: 16, fontWeight: "800" },
  modalBackdrop: { flex: 1, backgroundColor: "rgba(0,0,0,0.3)" },
  modalCard: {
    position: "absolute",
    left: 16,
    right: 16,
    top: "25%",
    backgroundColor: "#fff",
    borderRadius: 16,
    padding: 16,
  },
  modalTitle: {
    fontSize: 16,
    fontWeight: "800",
    color: "#262626",
    marginBottom: 8,
  },
  langItem: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    paddingVertical: 12,
  },
  langLabel: { fontSize: 16, color: "#171717", fontWeight: "600" },
  langCheck: { fontSize: 16, color: "#16a34a", fontWeight: "800" },
});
