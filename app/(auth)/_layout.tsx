// import { AuthProvider } from '@/contexts/AuthProvider';
// import { Slot } from 'expo-router';

// export default function RootLayout() {
//   return (
//     <AuthProvider>
//       <Slot />
//     </AuthProvider>
//   );
// }


// app/(auth)/_layout.tsx\\

// import React from 'react';
// import "../../src/il8n/il8n";   

// import { Stack } from 'expo-router';

// export default function AuthLayout() {
//   return (
//     <Stack screenOptions={{ headerShown: false }}>
//       <Stack.Screen name ="frist"/>
//       <Stack.Screen name="wellcome" />
//       <Stack.Screen name="login" />
      
      
//     </Stack>
//   );
// }
// app/(auth)/_layout.tsx
import React from "react";
import { Stack } from "expo-router";
import { I18nextProvider } from "react-i18next";
import i18n from "../../src/il8n/il8n"; // 👈 use default export

export default function AuthLayout() {
  return (
    <I18nextProvider i18n={i18n}>
      <Stack screenOptions={{ headerShown: false }}>
        <Stack.Screen name="frist" />
        <Stack.Screen name="wellcome" />
        <Stack.Screen name="login" />
        <Stack.Screen name="register" />
      </Stack>
    </I18nextProvider>
  );
}
