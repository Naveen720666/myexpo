import { Tabs } from 'expo-router';
import React from 'react';
import { Platform } from 'react-native';

// import { HapticTab } from '@/components/HapticTab';
// import { IconSymbol } from '@/components/ui/IconSymbol';
// import TabBarBackground from '@/components/ui/TabBarBackground';
import { Colors } from '@/constants/Colors';
import { useColorScheme } from '@/hooks/useColorScheme';

export default function TabLayout() {
  const colorScheme = useColorScheme();

  return (
    <Tabs
      screenOptions={{
        tabBarActiveTintColor: Colors[colorScheme ?? 'light'].tint,
        headerShown: false,
        // tabBarButton: HapticTab,
        // tabBarBackground: TabBarBackground,
        tabBarStyle: Platform.select({
          ios: {
            // Use a transparent background on iOS to show the blur effect
            position: 'absolute',
          },
          default: {},
        }),
      }}>
      <Tabs.Screen
        name="index"
        options={{
          title: 'Home',
          // tabBarIcon: ({ color }) => <IconSymbol size={28} name="house.fill" color={color} />,
        }}
      />
      <Tabs.Screen
        name="explore"
        options={{
          title: 'Explore',
          // tabBarIcon: ({ color }) => <IconSymbol size={28} name="paperplane.fill" color={color} />,
        }}
      />
    </Tabs>
  );
}


// // // import { Tabs } from "expo-router";

// // // export default function TabLayout() {
// // //   return (
// // //     <Tabs>
// // //       <Tabs.Screen name="home" options={{ title: "index.tsx" }} />
// // //       <Tabs.Screen name="explore" options={{ title: "Explore" }} />
// // //     </Tabs>
// // //   );
// // // }

// import React from "react";
// import { Platform } from "react-native";
// import { Tabs } from "expo-router";
// // import { Ionicons } from "@expo/vector-icons";
// // import { COLORS } from "@/constants/theme"; // check file name

// export default function TabLayout() {
//   return (
//     <Tabs
//       screenOptions={{
//         tabBarShowLabel: false,
//         headerShown: false,
//         // tabBarActiveTintColor: COLORS.primary,
//         // tabBarInactiveTintColor: COLORS.grey,
//         tabBarStyle: {
//           backgroundColor: "black",
//           borderTopWidth: 0,
//           position: "absolute",
//           elevation: 0,
//           height: Platform.OS === "ios" ? 80 : 60,
//           paddingBottom: Platform.OS === "ios" ? 20 : 10,
//         },
//       }}
//     >
//       <Tabs.Screen
//         name="index"
//         options={{
//           tabBarIcon: ({ size, color }) => (
//             <Ionicons name="home" size={size} color={color} />
//           ),
//         }}
//       />

//       {/** Only include tabs if the corresponding file exists */}
//       <Tabs.Screen
//         name="bookmarks"
//         options={{
//           tabBarIcon: ({ size, color }) => (
//             <Ionicons name="bookmarks" size={size} color={color} />
//           ),
//         }}
//       />

//       <Tabs.Screen
//         name="create"
//         options={{
//           tabBarIcon: ({ size, color }) => (
//             <Ionicons name="add-circle" size={size} color={color} />
//           ),
//         }}
//       />

//       {/* <Tabs.Screen
//         name="notification"
//         options={{
//           tabBarIcon: ({ size, color }) => (
//             <Ionicons name="heart" size={size} color={color} />
//           ),
//         }}
//       /> */}

//       {/* <Tabs.Screen
//         name="profile"
//         options={{
//           tabBarIcon: ({ size, color }) => (
//             <Ionicons name="person-circle" size={size} color={color} />
//           ),
//         }}
//       /> */}
//     // </Tabs>
//   );
// }

