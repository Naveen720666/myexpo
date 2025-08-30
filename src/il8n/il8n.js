import i18n from "i18next";
import { initReactI18next } from "react-i18next";
import AsyncStorage from "@react-native-async-storage/async-storage";

const resources = {
  en: { translation: { welcome: "Welcome", tagline: "India's Own Bazaar", login: "Login" } },
  hi: { translation: { welcome: "स्वागत है", tagline: "भारत का अपना बाज़ार", login: "लॉगिन" } },
  ta: { translation: { welcome: "வரவேற்கிறோம்", tagline: "இந்தியாவின் சொந்த பஜார்", login: "உள் நுழை" } },
  te: { translation: { welcome: "స్వాగతం", tagline: "భారతదేశపు బజార్", login: "ప్రవేశించు" } },
  mr: { translation: { welcome: "स्वागत आहे", tagline: "भारताचा स्वतःचा बाजार", login: "लॉगिन" } },
  gu: { translation: { welcome: "સ્વાગત છે", tagline: "ભારતનો પોતાનો બજાર", login: "લૉગિન" } },
  pa: { translation: { welcome: "ਸਵਾਗਤ ਹੈ", tagline: "ਭਾਰਤ ਦਾ ਆਪਣਾ ਬਾਜ਼ਾਰ", login: "ਲਾਗਿਨ" } },
  bn: { translation: { welcome: "স্বাগতম", tagline: "ভারতের নিজস্ব বাজার", login: "লগইন" } },
  ur: { translation: { welcome: "خوش آمدید", tagline: "بھارت کا اپنا بازار", login: "لاگ ان" } },
};

i18n.use(initReactI18next).init({
      compatibilityJSON: "v3", // 👈 important for React Native

  resources,
  lng: "en", // default
  fallbackLng: "en",
  interpolation: { escapeValue: false },
});

// Save & Load Language
export const setAppLanguage = async (lang) => {
  await AsyncStorage.setItem("appLanguage", lang);
  i18n.changeLanguage(lang);
};
export const loadAppLanguage = async () => {
  const lang = await AsyncStorage.getItem("appLanguage");
  if (lang) i18n.changeLanguage(lang);
};

export default i18n;
