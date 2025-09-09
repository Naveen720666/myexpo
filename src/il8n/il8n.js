import i18n from "i18next";
import { initReactI18next } from "react-i18next";
import AsyncStorage from "@react-native-async-storage/async-storage";
const resources = {
  en: {
    translation: {
      welcome: "Welcome",
      tagline: "India's Own Bazaar",
      login: "Login",
      enterNumber: "Enter the Number",
      enterOtp: "Enter OTP",
      sendOtp: "Send OTP",
      verifyLogin: "Verify & Login",
      enterName: "Enter Name",
      gender: "Select Gender",
      male: "Male",
      female: "Female",
      other: "Other",
      city: "Select City",
      jind: "Jind",
      rohtak: "Rohtak",
      hisar: "Hisar",
      bhiwani: "Bhiwani",
      kathal: "Kathal",
      panipat: "Panipat",
      role: "Select Role",
      admin: "Admin",
      user: "User",
      submit: "Submit",
    },
  },
  hi: {
    translation: {
      welcome: "स्वागत है",
      tagline: "भारत का अपना बाज़ार",
      login: "लॉगिन",
      enterNumber: "नंबर दर्ज करें",
      enterOtp: "ओटीपी दर्ज करें",
      sendOtp: "ओटीपी भेजें",
      verifyLogin: "सत्यापित करें और लॉगिन करें",
      enterName: "नाम दर्ज करें",
      gender: "लिंग चुनें",
      male: "पुरुष",
      female: "महिला",
      other: "अन्य",
      city: "शहर चुनें",
      jind: "जिंद",
      rohtak: "रोहतक",
      hisar: "हिसार",
      bhiwani: "भिवानी",
      kathal: "कैथल",
      panipat: "पानीपत",
      role: "भूमिका चुनें",
      admin: "प्रशासक",
      user: "उपयोगकर्ता",
      submit: "जमा करें",
    },
  },
};

i18n.use(initReactI18next).init({
  compatibilityJSON: "v3",
  resources,
  lng: "en",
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
