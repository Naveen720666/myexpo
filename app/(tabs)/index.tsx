// // import React, { useMemo, useRef, useState } from "react";
// // import {
// //   View,
// //   Text,
// //   StyleSheet,
// //   ScrollView,
// //   Image,
// //   TextInput,
// //   TouchableOpacity,
// //   FlatList,
// //   Dimensions,
// //   ImageSourcePropType,
// // } from "react-native";
// // import { useNavigation } from "@react-navigation/native";
// // import { Stack } from "expo-router";
// // import { Ionicons, MaterialIcons } from "@expo/vector-icons";
// // import {
// //   categories,
// //   offers,
// //   cosmetics,
// //   banners,
// //   chips,
// //   usersay,
// // } from "../../src/data/Proud";

// // type Product = {
// //   id: string;
// //   title: string;
// //   price: string;
// //   rating: number;
// //   distance: string;
// //   image: ImageSourcePropType;
// // };

// // const { width } = Dimensions.get("window");

// // const LOGO = require("../../assets/images/logo.png");
// // const AVATAR = require("../../assets/images/5.png");

// // function Dot({ active }: { active: boolean }) {
// //   return <View style={[styles.dot, active && styles.dotActive]} />;
// // }

// // export default function HomeScreen() {
// //   const [query, setQuery] = useState("");
// //   const [activeBanner, setActiveBanner] = useState(0);
// //   const scrollRef = useRef<ScrollView>(null);
// //   const navigation = useNavigation(); // ✅ hook moved inside component

// //   const groupedCosmetics = useMemo(() => {
// //     const rows: Product[][] = [];
// //     for (let i = 0; i < cosmetics.length; i += 3) {
// //       rows.push(cosmetics.slice(i, i + 3));
// //     }
// //     return rows;
// //   }, []);

// //   return (
// //     <>
// //       <Stack.Screen options={{ headerShown: false }} />

// //       <ScrollView style={styles.container} showsVerticalScrollIndicator={false}>
// //         {/* Header */}
// //         <View style={styles.header}>
// //           <Image source={LOGO} style={styles.logo} />
// //           <View style={styles.headerIcons}>
// //             <TouchableOpacity style={styles.iconBtn}>
// //               <Ionicons name="heart-outline" size={22} color="#ff2d55" />
// //             </TouchableOpacity>
// //             <TouchableOpacity style={styles.iconBtn}>
// //               <Ionicons name="cart-outline" size={22} color="#ff2d55" />
// //             </TouchableOpacity>
// //           </View>
// //         </View>

// //         {/* Search */}
// //         <View style={styles.searchBox}>
// //           <Ionicons name="search" size={18} color="#9AA0A6" />
// //           <TextInput
// //             placeholder="Search for products, brands or use for voice..."
// //             placeholderTextColor="#9AA0A6"
// //             value={query}
// //             onChangeText={setQuery}
// //             style={styles.searchInput}
// //           />
// //         </View>
// //         <View style={styles.searchActions}>
// //           <TouchableOpacity style={styles.searchActionBtn}>
// //             <Ionicons name="cloud-upload-outline" size={16} color="#555" />
// //             <Text style={styles.searchActionText}>Upload Image</Text>
// //           </TouchableOpacity>
// //           <TouchableOpacity style={styles.searchActionBtn}>
// //             <MaterialIcons name="keyboard-voice" size={16} color="#555" />
// //             <Text style={styles.searchActionText}>Voice Search</Text>
// //           </TouchableOpacity>
// //         </View>

// //         {/* Banner */}
// //         <View style={styles.bannerWrap}>
// //           <ScrollView
// //             ref={scrollRef}
// //             horizontal
// //             pagingEnabled
// //             showsHorizontalScrollIndicator={false}
// //             onScroll={(e) => {
// //               const idx = Math.round(e.nativeEvent.contentOffset.x / width);
// //               setActiveBanner(idx);
// //             }}
// //             scrollEventThrottle={16}
// //           >
// //             {banners.map((img, idx) => (
// //               <Image key={idx} source={img} style={styles.bannerImg} />
// //             ))}
// //           </ScrollView>
// //           <View style={styles.dotsRow}>
// //             {banners.map((_, i) => (
// //               <Dot key={i} active={i === activeBanner} />
// //             ))}
// //           </View>
// //         </View>

// //         {/* Top Category */}
// //         <View style={styles.sectionHeader}>
// //           <Text style={styles.sectionTitle}>Top Category</Text>
// //           <TouchableOpacity
// //             style={styles.viewAllRow}
// //             onPress={() => navigation.navigate("detailsScreen" as never)} // ✅
// //           >
// //             <Text style={styles.viewAll}>View All</Text>
// //             <Ionicons name="arrow-forward" size={16} color="#ff2d55" />
// //           </TouchableOpacity>
// //         </View>

// //         <FlatList
// //           data={categories}
// //           keyExtractor={(i) => i.id}
// //           horizontal
// //           showsHorizontalScrollIndicator={false}
// //           contentContainerStyle={{ paddingHorizontal: 12 }}
// //           renderItem={({ item }) => (
// //             <View style={styles.catCard}>
// //               <Image source={item.image} style={styles.catImage} />
// //               <Text style={styles.catTitle}>{item.name}</Text>
// //               <View style={styles.catBadge}>
// //                 <Text style={styles.catBadgeText}>{item.name}</Text>
// //               </View>
// //             </View>
// //           )}
// //         />

// //         {/* Special Offers */}
// //         <Text
// //           style={[styles.sectionTitle, { textAlign: "center", marginTop: 16 }]}
// //         >
// //           Special Offers
// //         </Text>

// //         <View style={styles.offerGrid}>
// //           {offers.map((offer) => (
// //             <View key={offer.id} style={styles.offerCard}>
// //               <Image source={offer.image} style={styles.offerImage} />
// //               <View style={styles.offerLabel}>
// //                 <Text style={styles.offerText}>{offer.title}</Text>
// //               </View>
// //             </View>
// //           ))}
// //         </View>

// //         {/* Browse by Cosmetics */}
// //         <View style={styles.sectionHeader}>
// //           <Text style={styles.sectionTitle}>Browse by Cosmatics</Text>
// //           <TouchableOpacity style={styles.viewAllRow}>
// //             <Text style={styles.viewAll}>View All</Text>
// //             <Ionicons name="arrow-forward" size={16} color="#ff2d55" />
// //           </TouchableOpacity>
// //         </View>

// //         <ScrollView
// //           horizontal
// //           showsHorizontalScrollIndicator={false}
// //           contentContainerStyle={{ paddingHorizontal: 12, gap: 8 }}
// //         >
// //           {chips.map((c, i) => (
// //             <TouchableOpacity
// //               key={i}
// //               style={[styles.chip, i === 0 && styles.chipActive]}
// //             >
// //               <Text
// //                 style={[styles.chipText, i === 0 && styles.chipTextActive]}
// //               >
// //                 {c}
// //               </Text>
// //             </TouchableOpacity>
// //           ))}
// //         </ScrollView>

// //         <View style={{ height: 12 }} />

// //         {groupedCosmetics.map((row, idx) => (
// //           <View key={idx} style={styles.cosmeticRow}>
// //             {row.map((p) => (
// //               <View key={p.id} style={styles.productCard}>
// //                 <View style={styles.productImageWrap}>
// //                   <Image source={p.image} style={styles.productImage} />
// //                 </View>
// //                 <Text style={styles.productTitle} numberOfLines={1}>
// //                   {p.title}
// //                 </Text>
// //                 <Text style={styles.productMeta}>
// //                   ☆ {p.rating} | {p.distance}
// //                 </Text>
// //                 <Text style={styles.productPrice}>{p.price}</Text>
// //               </View>
// //             ))}
// //           </View>
// //         ))}

// //         {/* Why Choose Us */}
// //         <Text
// //           style={[styles.sectionTitle, { textAlign: "center", marginTop: 24 }]}
// //         >
// //           Why Choose Us
// //         </Text>

// //         <View style={styles.featureCard}>
// //           <View style={styles.featureIconWrap}>
// //             <Ionicons name="rocket-outline" size={20} color="#ff2d55" />
// //           </View>
// //           <View style={{ flex: 1 }}>
// //             <Text style={styles.featureTitle}>Fast Delivery</Text>
// //             <Text style={styles.featureDesc}>
// //               We partner only with verified and top-rated suppliers.
// //             </Text>
// //           </View>
// //         </View>

// //         <View style={styles.featureCard}>
// //           <View style={styles.featureIconWrap}>
// //             <Ionicons name="pricetag-outline" size={20} color="#10B981" />
// //           </View>
// //           <View style={{ flex: 1 }}>
// //             <Text style={styles.featureTitle}>Transparent Pricing</Text>
// //             <Text style={styles.featureDesc}>
// //               No hidden fees – upfront prices from trusted sellers.
// //             </Text>
// //           </View>
// //         </View>

// //         <View style={styles.featureCard}>
// //           <View style={styles.featureIconWrap}>
// //             <Ionicons
// //               name="shield-checkmark-outline"
// //               size={20}
// //               color="#3B82F6"
// //             />
// //           </View>
// //           <View style={{ flex: 1 }}>
// //             <Text style={styles.featureTitle}>Trusted Customers</Text>
// //             <Text style={styles.featureDesc}>
// //               We partner only with verified and top-rated suppliers.
// //             </Text>
// //           </View>
// //         </View>

// //         {/* Testimonials */}
// //         <Text
// //           style={[styles.sectionTitle, { textAlign: "center", marginTop: 24 }]}
// //         >
// //           What Our Users Say
// //         </Text>

// //         <ScrollView
// //           horizontal
// //           showsHorizontalScrollIndicator={false}
// //           contentContainerStyle={{ paddingHorizontal: 12, gap: 12 }}
// //         >
// //           {usersay.map((u, idx) => (
// //             <View key={idx} style={styles.testimonialCard}>
// //               <Image source={u.image} style={styles.avatar} />
// //               <Text style={styles.testRole}>{u.name}</Text>
// //               <Text style={styles.testName}>{u.name}</Text>
// //               <Text style={styles.testText}>{u.review}</Text>
// //             </View>
// //           ))}
// //         </ScrollView>

// //         <Text style={styles.copy}>
// //           © 2015–2025 SmartDesiDukan Online Pvt. Ltd. (v7.2.4 build)
// //         </Text>
// //         <View style={{ height: 40 }} />
// //       </ScrollView>
// //     </>
// //   );
// // }

// // // ---------- Styles ----------
// // const styles = StyleSheet.create({
// //   container: { flex: 1, backgroundColor: "#fff" },

// //   // header
// //   header: {
// //     flexDirection: "row",
// //     alignItems: "center",
// //     paddingHorizontal: 6,
// //     paddingTop: 12,
// //     paddingBottom: 6,
// //     justifyContent: "space-between",
// //   },
// //   logo: { width: 130, height: 66, resizeMode: "contain" },
// //   headerIcons: { flexDirection: "row", gap: 6 },
// //   iconBtn: {
// //     width: 76,
// //     height: 76,
// //     borderRadius: 18,
// //     alignItems: "center",
// //     justifyContent: "center",
// //     backgroundColor: "#fff",
// //     shadowColor: "#000",
// //     shadowOpacity: 0.06,
// //     shadowRadius: 6,
// //     elevation: 1,
// //   },

// //   // search
// //   searchBox: {
// //     marginHorizontal: 12,
// //     flexDirection: "row",
// //     alignItems: "center",
// //     gap: 8,
// //     backgroundColor: "#F3F4F6",
// //     borderRadius: 12,
// //     paddingHorizontal: 12,
// //     height: 48,
// //   },
// //   searchInput: { flex: 1, fontSize: 14, color: "#111" },
// //   searchActions: {
// //     flexDirection: "row",
// //     gap: 10,
// //     paddingHorizontal: 16,
// //     marginTop: 8,
// //   },
// //   searchActionBtn: {
// //     flexDirection: "row",
// //     alignItems: "center",
// //     gap: 6,
// //     paddingHorizontal: 12,
// //     paddingVertical: 6,
// //     borderRadius: 20,
// //     backgroundColor: "#F8F9FA",
// //   },
// //   searchActionText: { color: "#444", fontSize: 12, fontWeight: "600" },

// //   // banner
// //   bannerWrap: { marginTop: 16 },
// //   bannerImg: {
// //     width,
// //     height: 160,
// //     resizeMode: "cover",
// //   },
// //   dotsRow: {
// //     flexDirection: "row",
// //     justifyContent: "center",
// //     gap: 6,
// //     marginTop: 6,
// //   },
// //   dot: { width: 6, height: 6, borderRadius: 3, backgroundColor: "#e5e7eb" },
// //   dotActive: { backgroundColor: "#ff2d55" },

// //   // sections
// //   sectionHeader: {
// //     marginTop: 18,
// //     paddingHorizontal: 12,
// //     flexDirection: "row",
// //     justifyContent: "space-between",
// //     alignItems: "center",
// //   },
// //   sectionTitle: { fontSize: 18, fontWeight: "800", color: "#222" },
// //   viewAllRow: { flexDirection: "row", alignItems: "center", gap: 6 },
// //   viewAll: { color: "#ff2d55", fontWeight: "700" },

// //   // categories
// //   catCard: {
// //     width: 120,
// //     height: 150,
// //     marginRight: 10,
// //     borderRadius: 16,
// //     backgroundColor: "#fff",
// //     padding: 8,
// //     alignItems: "center",
// //     justifyContent: "flex-start",
// //     elevation: 1,
// //     shadowColor: "#000",
// //     shadowOpacity: 0.05,
// //     shadowRadius: 5,
// //   },
// //   catImage: {
// //     width: "100%",
// //     height: 95,
// //     resizeMode: "cover",
// //     borderRadius: 12,
// //   },
// //   catTitle: { marginTop: 6, fontWeight: "800", color: "#222" },
// //   catBadge: {
// //     position: "absolute",
// //     bottom: 8,
// //     left: 8,
// //     right: 8,
// //     backgroundColor: "#ff2d55",
// //     paddingVertical: 6,
// //     borderRadius: 10,
// //     alignItems: "center",
// //   },
// //   catBadgeText: { color: "#fff", fontWeight: "900" },

// //   // offers
// //   offerGrid: {
// //     paddingHorizontal: 12,
// //     marginTop: 12,
// //     flexDirection: "row",
// //     flexWrap: "wrap",
// //     justifyContent: "space-between",
// //     rowGap: 12,
// //   },
// //   offerCard: {
// //     width: (width - 12 * 2 - 12) / 2,
// //     height: 160,
// //     borderRadius: 16,
// //     backgroundColor: "#fff",
// //     overflow: "hidden",
// //     elevation: 1,
// //     shadowColor: "#000",
// //     shadowOpacity: 0.05,
// //     shadowRadius: 5,
// //   },
// //   offerImage: { width: "100%", height: "100%", resizeMode: "cover" },
// //   offerLabel: {
// //     position: "absolute",
// //     bottom: 10,
// //     left: 10,
// //     right: 10,
// //     backgroundColor: "rgba(0,0,0,0.65)",
// //     borderRadius: 10,
// //     paddingVertical: 8,
// //     alignItems: "center",
// //   },
// //   offerText: { color: "#fff", fontWeight: "900" },

// //   // chips + cosmetics
// //   chip: {
// //     paddingHorizontal: 14,
// //     paddingVertical: 8,
// //     borderRadius: 16,
// //     backgroundColor: "#F3F4F6",
// //   },
// //   chipActive: { backgroundColor: "#ffeff3" },
// //   chipText: { color: "#444", fontWeight: "600" },
// //   chipTextActive: { color: "#ff2d55" },
// //   cosmeticRow: {
// //     flexDirection: "row",
// //     gap: 12,
// //     paddingHorizontal: 12,
// //     marginBottom: 12,
// //   },
// //   productCard: {
// //     flex: 1,
// //     backgroundColor: "#fff",
// //     borderRadius: 14,
// //     padding: 8,
// //     elevation: 1,
// //     shadowColor: "#000",
// //     shadowOpacity: 0.05,
// //     shadowRadius: 5,
// //   },
// //   productImageWrap: {
// //     height: 90,
// //     borderRadius: 10,
// //     overflow: "hidden",
// //     backgroundColor: "#fafafa",
// //     marginBottom: 6,
// //   },
// //   productImage: { width: "100%", height: "100%", resizeMode: "cover" },
// //   productTitle: { fontWeight: "800", color: "#333" },
// //   productMeta: { color: "#666", fontSize: 12, marginTop: 2 },
// //   productPrice: { fontWeight: "900", marginTop: 6 },

// //   // features
// //   featureCard: {
// //     marginTop: 12,
// //     marginHorizontal: 12,
// //     backgroundColor: "#fff",
// //     borderRadius: 16,
// //     padding: 14,
// //     flexDirection: "row",
// //     gap: 12,
// //     elevation: 1,
// //     shadowColor: "#000",
// //     shadowOpacity: 0.05,
// //     shadowRadius: 5,
// //   },
// //   featureIconWrap: {
// //     width: 36,
// //     height: 36,
// //     borderRadius: 10,
// //     backgroundColor: "#F3F4F6",
// //     alignItems: "center",
// //     justifyContent: "center",
// //   },
// //   featureTitle: { fontWeight: "900", color: "#222" },
// //   featureDesc: { color: "#666", marginTop: 2, lineHeight: 18 },

// //   // testimonials
// //   testimonialCard: {
// //     width: width * 0.72,
// //     backgroundColor: "#fff",
// //     borderRadius: 16,
// //     padding: 14,
// //     elevation: 1,
// //     shadowColor: "#000",
// //     shadowOpacity: 0.05,
// //     shadowRadius: 5,
// //   },
// //   avatar: { width: 40, height: 40, borderRadius: 20 },
// //   testRole: { color: "#888", fontSize: 12 },
// //   testName: { fontWeight: "900", color: "#222" },
// //   testText: { marginTop: 10, color: "#444", lineHeight: 18 },

// //   // footer
// //   copy: {
// //     textAlign: "center",
// //     color: "#999",
// //     marginTop: 10,
// //     fontSize: 12,
// //   },
// // });




// import React, { useMemo, useRef, useState } from "react";
// // const router = useRouter();

// // import { useNavigation } from "@react-navigation/native";\
// // const navigation = useNavigation();

// const router = useRouter();

// import {
//   View,
//   Text,
//   StyleSheet,
//   ScrollView,
//   Image,
//   TextInput,
//   TouchableOpacity,
//   FlatList,
//   Dimensions,
//   ImageSourcePropType,
// } from "react-native";
// // import { useNavigation } from "@react-navigation/native";
// import { Stack, useRouter } from "expo-router";
// import { Ionicons, MaterialIcons } from "@expo/vector-icons";
// import {
//   categories,
//   offers,
//   cosmetics,
//   banners,
//   chips,
//   usersay,
// } from "../../src/data/Proud";

// type Product = {
//   id: string;
//   title: string;
//   price: string;
//   rating: number;
//   distance: string;
//   image: ImageSourcePropType;
// };

// const { width } = Dimensions.get("window");

// const LOGO = require("../../assets/images/logo.png");
// const AVATAR = require("../../assets/images/5.png");

// function Dot({ active }: { active: boolean }) {
//   return <View style={[styles.dot, active && styles.dotActive]} />;
// }

// export default function HomeScreen() {
//   const [query, setQuery] = useState("");
//   const [activeBanner, setActiveBanner] = useState(0);
//   const scrollRef = useRef<ScrollView>(null);
//   // const navigation = useNavigation(); // ✅ hook moved inside component

//   const groupedCosmetics = useMemo(() => {
//     const rows: Product[][] = [];
//     for (let i = 0; i < cosmetics.length; i += 3) {
//       rows.push(cosmetics.slice(i, i + 3));
//     }
//     return rows;
//   }, []);

//   return (
//     <>
//       <Stack.Screen options={{ headerShown: false }} />

//       <ScrollView style={styles.container} showsVerticalScrollIndicator={false}>
//         {/* Header */}
//         <View style={styles.header}>
//           <Image source={LOGO} style={styles.logo} />
//           <View style={styles.headerIcons}>
//             <TouchableOpacity style={styles.iconBtn}>
//               <Ionicons name="heart-outline" size={22} color="#ff2d55" />
//             </TouchableOpacity>
//             <TouchableOpacity style={styles.iconBtn}>
//               <Ionicons name="cart-outline" size={22} color="#ff2d55" />
//             </TouchableOpacity>
//           </View>
//         </View>

//         {/* Search */}
//         <View style={styles.searchBox}>
//           <Ionicons name="search" size={18} color="#9AA0A6" />
//           <TextInput
//             placeholder="Search for products, brands or use for voice..."
//             placeholderTextColor="#9AA0A6"
//             value={query}
//             onChangeText={setQuery}
//             style={styles.searchInput}
//           />
//         </View>
//         <View style={styles.searchActions}>
//           <TouchableOpacity style={styles.searchActionBtn}>
//             <Ionicons name="cloud-upload-outline" size={16} color="#555" />
//             <Text style={styles.searchActionText}>Upload Image</Text>
//           </TouchableOpacity>
//           <TouchableOpacity style={styles.searchActionBtn}>
//             <MaterialIcons name="keyboard-voice" size={16} color="#555" />
//             <Text style={styles.searchActionText}>Voice Search</Text>
//           </TouchableOpacity>
//         </View>

//         {/* Banner */}
//         <View style={styles.bannerWrap}>
//           <ScrollView
//             ref={scrollRef}
//             horizontal
//             pagingEnabled
//             showsHorizontalScrollIndicator={false}
//             onScroll={(e) => {
//               const idx = Math.round(e.nativeEvent.contentOffset.x / width);
//               setActiveBanner(idx);
//             }}
//             scrollEventThrottle={16}
//           >
//             {banners.map((img, idx) => (
//               <Image key={idx} source={img} style={styles.bannerImg} />
//             ))}
//           </ScrollView>
//           <View style={styles.dotsRow}>
//             {banners.map((_, i) => (
//               <Dot key={i} active={i === activeBanner} />
//             ))}
//           </View>
//         </View>

//         {/* Top Category */}
//         <View style={styles.sectionHeader}>
//           <Text style={styles.sectionTitle}>Top Category</Text>
//           <TouchableOpacity
//             style={styles.viewAllRow}
//             onPress={() => router.push("/detailsScreen" as never)} // ✅
//           >
//             <Text style={styles.viewAll}>View All</Text>
//             <Ionicons name="arrow-forward" size={16} color="#ff2d55" />
//           </TouchableOpacity>
//         </View>

//         <FlatList
//           data={categories}
//           keyExtractor={(i) => i.id}
//           horizontal
//           showsHorizontalScrollIndicator={false}
//           contentContainerStyle={{ paddingHorizontal: 12 }}
//           renderItem={({ item }) => (
//             <View style={styles.catCard}>
//               <Image source={item.image} style={styles.catImage} />
//               <Text style={styles.catTitle}>{item.name}</Text>
//               <View style={styles.catBadge}>
//                 <Text style={styles.catBadgeText}>{item.name}</Text>
//               </View>
//             </View>
//           )}
//         />

//         {/* Special Offers */}
//         <Text
//           style={[styles.sectionTitle, { textAlign: "center", marginTop: 16 }]}
//         >
//           Special Offers
//         </Text>

//         <View style={styles.offerGrid}>
//           {offers.map((offer) => (
//             <View key={offer.id} style={styles.offerCard}>
//               <Image source={offer.image} style={styles.offerImage} />
//               <View style={styles.offerLabel}>
//                 <Text style={styles.offerText}>{offer.title}</Text>
//               </View>
//             </View>
//           ))}
//         </View>

//         {/* Browse by Cosmetics */}
//         <View style={styles.sectionHeader}>
//           <Text style={styles.sectionTitle}>Browse by Cosmatics</Text>
//           <TouchableOpacity style={styles.viewAllRow}>
//             <Text style={styles.viewAll}>View All</Text>
//             <Ionicons name="arrow-forward" size={16} color="#ff2d55" />
//           </TouchableOpacity>
//         </View>

//         <ScrollView
//           horizontal
//           showsHorizontalScrollIndicator={false}
//           contentContainerStyle={{ paddingHorizontal: 12, gap: 8 }}
//         >
//           {chips.map((c, i) => (
//             <TouchableOpacity
//               key={i}
//               style={[styles.chip, i === 0 && styles.chipActive]}
//             >
//               <Text
//                 style={[styles.chipText, i === 0 && styles.chipTextActive]}
//               >
//                 {c}
//               </Text>
//             </TouchableOpacity>
//           ))}
//         </ScrollView>

//         <View style={{ height: 12 }} />

//         {groupedCosmetics.map((row, idx) => (
//           <View key={idx} style={styles.cosmeticRow}>
//             {row.map((p) => (
//               <View key={p.id} style={styles.productCard}>
//                 <View style={styles.productImageWrap}>
//                   <Image source={p.image} style={styles.productImage} />
//                 </View>
//                 <Text style={styles.productTitle} numberOfLines={1}>
//                   {p.title}
//                 </Text>
//                 <Text style={styles.productMeta}>
//                   ☆ {p.rating} | {p.distance}
//                 </Text>
//                 <Text style={styles.productPrice}>{p.price}</Text>
//               </View>
//             ))}
//           </View>
//         ))}

//         {/* Why Choose Us */}
//         <Text
//           style={[styles.sectionTitle, { textAlign: "center", marginTop: 24 }]}
//         >
//           Why Choose Us
//         </Text>

//         <View style={styles.featureCard}>
//           <View style={styles.featureIconWrap}>
//             <Ionicons name="rocket-outline" size={20} color="#ff2d55" />
//           </View>
//           <View style={{ flex: 1 }}>
//             <Text style={styles.featureTitle}>Fast Delivery</Text>
//             <Text style={styles.featureDesc}>
//               We partner only with verified and top-rated suppliers.
//             </Text>
//           </View>
//         </View>

//         <View style={styles.featureCard}>
//           <View style={styles.featureIconWrap}>
//             <Ionicons name="pricetag-outline" size={20} color="#10B981" />
//           </View>
//           <View style={{ flex: 1 }}>
//             <Text style={styles.featureTitle}>Transparent Pricing</Text>
//             <Text style={styles.featureDesc}>
//               No hidden fees – upfront prices from trusted sellers.
//             </Text>
//           </View>
//         </View>

//         <View style={styles.featureCard}>
//           <View style={styles.featureIconWrap}>
//             <Ionicons
//               name="shield-checkmark-outline"
//               size={20}
//               color="#3B82F6"
//             />
//           </View>
//           <View style={{ flex: 1 }}>
//             <Text style={styles.featureTitle}>Trusted Customers</Text>
//             <Text style={styles.featureDesc}>
//               We partner only with verified and top-rated suppliers.
//             </Text>
//           </View>
//         </View>

//         {/* Testimonials */}
//         <Text
//           style={[styles.sectionTitle, { textAlign: "center", marginTop: 24 }]}
//         >
//           What Our Users Say
//         </Text>

//         <ScrollView
//           horizontal
//           showsHorizontalScrollIndicator={false}
//           contentContainerStyle={{ paddingHorizontal: 12, gap: 12 }}
//         >
//           {usersay.map((u, idx) => (
//             <View key={idx} style={styles.testimonialCard}>
//               <Image source={u.image} style={styles.avatar} />
//               <Text style={styles.testRole}>{u.profession}</Text>
//               <Text style={styles.testName}>{u.name}</Text>
//               <Text style={styles.testText}>{u.review}</Text>
//             </View>
//           ))}
//         </ScrollView>

//         <Text style={styles.copy}>
//           © 2015–2025 SmartDesiDukan Online Pvt. Ltd. (v7.2.4 build)
//         </Text>
//         <View style={{ height: 40 }} />
//       </ScrollView>
//     </>
//   );
// }

// // ---------- Styles ----------
// const styles = StyleSheet.create({
//   container: { flex: 1, backgroundColor: "#fff" },

//   // header
//   header: {
//     flexDirection: "row",
//     alignItems: "center",
//     paddingHorizontal: 6,
//     paddingTop: 12,
//     paddingBottom: 6,
//     justifyContent: "space-between",
//   },
//   logo: { width: 130, height: 66, resizeMode: "contain" },
//   headerIcons: { flexDirection: "row", gap: 6 },
//   iconBtn: {
//     width: 76,
//     height: 76,
//     borderRadius: 18,
//     alignItems: "center",
//     justifyContent: "center",
//     backgroundColor: "#fff",
//     shadowColor: "#000",
//     shadowOpacity: 0.06,
//     shadowRadius: 6,
//     elevation: 1,
//   },

//   // search
//   searchBox: {
//     marginHorizontal: 12,
//     flexDirection: "row",
//     alignItems: "center",
//     gap: 8,
//     backgroundColor: "#F3F4F6",
//     borderRadius: 12,
//     paddingHorizontal: 12,
//     height: 48,
//   },
//   searchInput: { flex: 1, fontSize: 14, color: "#111" },
//   searchActions: {
//     flexDirection: "row",
//     gap: 10,
//     paddingHorizontal: 16,
//     marginTop: 8,
//   },
//   searchActionBtn: {
//     flexDirection: "row",
//     alignItems: "center",
//     gap: 6,
//     paddingHorizontal: 12,
//     paddingVertical: 6,
//     borderRadius: 20,
//     backgroundColor: "#F8F9FA",
//   },
//   searchActionText: { color: "#444", fontSize: 12, fontWeight: "600" },

//   // banner
//   bannerWrap: { marginTop: 16 },
//   bannerImg: {
//     width,
//     height: 160,
//     resizeMode: "cover",
//   },
//   dotsRow: {
//     flexDirection: "row",
//     justifyContent: "center",
//     gap: 6,
//     marginTop: 6,
//   },
//   dot: { width: 6, height: 6, borderRadius: 3, backgroundColor: "#e5e7eb" },
//   dotActive: { backgroundColor: "#ff2d55" },

//   // sections
//   sectionHeader: {
//     marginTop: 18,
//     paddingHorizontal: 12,
//     flexDirection: "row",
//     justifyContent: "space-between",
//     alignItems: "center",
//   },
//   sectionTitle: { fontSize: 18, fontWeight: "800", color: "#222" },
//   viewAllRow: { flexDirection: "row", alignItems: "center", gap: 6 },
//   viewAll: { color: "#ff2d55", fontWeight: "700" },

//   // categories
//   catCard: {
//     width: 120,
//     height: 150,
//     marginRight: 10,
//     borderRadius: 16,
//     backgroundColor: "#fff",
//     padding: 8,
//     alignItems: "center",
//     justifyContent: "flex-start",
//     elevation: 1,
//     shadowColor: "#000",
//     shadowOpacity: 0.05,
//     shadowRadius: 5,
//   },
//   catImage: {
//     width: "100%",
//     height: 95,
//     resizeMode: "cover",
//     borderRadius: 12,
//   },
//   catTitle: { marginTop: 6, fontWeight: "800", color: "#222" },
//   catBadge: {
//     position: "absolute",
//     bottom: 8,
//     left: 8,
//     right: 8,
//     backgroundColor: "#ff2d55",
//     paddingVertical: 6,
//     borderRadius: 10,
//     alignItems: "center",
//   },
//   catBadgeText: { color: "#fff", fontWeight: "900" },

//   // offers
//   offerGrid: {
//     paddingHorizontal: 12,
//     marginTop: 12,
//     flexDirection: "row",
//     flexWrap: "wrap",
//     justifyContent: "space-between",
//     rowGap: 12,
//   },
//   offerCard: {
//     width: (width - 12 * 2 - 12) / 2,
//     height: 160,
//     borderRadius: 16,
//     backgroundColor: "#fff",
//     overflow: "hidden",
//     elevation: 1,
//     shadowColor: "#000",
//     shadowOpacity: 0.05,
//     shadowRadius: 5,
//   },
//   offerImage: { width: "100%", height: "100%", resizeMode: "cover" },
//   offerLabel: {
//     position: "absolute",
//     bottom: 10,
//     left: 10,
//     right: 10,
//     backgroundColor: "rgba(0,0,0,0.65)",
//     borderRadius: 10,
//     paddingVertical: 8,
//     alignItems: "center",
//   },
//   offerText: { color: "#fff", fontWeight: "900" },

//   // chips + cosmetics
//   chip: {
//     paddingHorizontal: 14,
//     paddingVertical: 8,
//     borderRadius: 16,
//     backgroundColor: "#F3F4F6",
//   },
//   chipActive: { backgroundColor: "#ffeff3" },
//   chipText: { color: "#444", fontWeight: "600" },
//   chipTextActive: { color: "#ff2d55" },
//   cosmeticRow: {
//     flexDirection: "row",
//     gap: 12,
//     paddingHorizontal: 12,
//     marginBottom: 12,
//   },
//   productCard: {
//     flex: 1,
//     backgroundColor: "#fff",
//     borderRadius: 14,
//     padding: 8,
//     elevation: 1,
//     shadowColor: "#000",
//     shadowOpacity: 0.05,
//     shadowRadius: 5,
//   },
//   productImageWrap: {
//     height: 90,
//     borderRadius: 10,
//     overflow: "hidden",
//     backgroundColor: "#fafafa",
//     marginBottom: 6,
//   },
//   productImage: { width: "100%", height: "100%", resizeMode: "cover" },
//   productTitle: { fontWeight: "800", color: "#333" },
//   productMeta: { color: "#666", fontSize: 12, marginTop: 2 },
//   productPrice: { fontWeight: "900", marginTop: 6 },

//   // features
//   featureCard: {
//     marginTop: 12,
//     marginHorizontal: 12,
//     backgroundColor: "#fff",
//     borderRadius: 16,
//     padding: 14,
//     flexDirection: "row",
//     gap: 12,
//     elevation: 1,
//     shadowColor: "#000",
//     shadowOpacity: 0.05,
//     shadowRadius: 5,
//   },
//   featureIconWrap: {
//     width: 36,
//     height: 36,
//     borderRadius: 10,
//     backgroundColor: "#F3F4F6",
//     alignItems: "center",
//     justifyContent: "center",
//   },
//   featureTitle: { fontWeight: "900", color: "#222" },
//   featureDesc: { color: "#666", marginTop: 2, lineHeight: 18 },

//   // testimonials
//   testimonialCard: {
//     width: width * 0.72,
//     backgroundColor: "#fff",
//     borderRadius: 16,
//     padding: 14,
//     elevation: 1,
//     shadowColor: "#000",
//     shadowOpacity: 0.05,
//     shadowRadius: 5,
//   },
//   avatar: { width: 40, height: 40, borderRadius: 20 },
//   testRole: { color: "#888", fontSize: 12 },
//   testName: { fontWeight: "900", color: "#222" },
//   testText: { marginTop: 10, color: "#444", lineHeight: 18 },

//   // footer
//   copy: {
//     textAlign: "center",
//     color: "#999",
//     marginTop: 10,
//     fontSize: 12,
//   },
// });





import React, { useMemo, useRef, useState } from "react";
// const router = useRouter();

// import { useNavigation } from "@react-navigation/native";\
// const navigation = useNavigation();

const router = useRouter();

import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  Image,
  TextInput,
  TouchableOpacity,
  FlatList,
  Dimensions,
  ImageSourcePropType,
} from "react-native";
import { useNavigation } from "@react-navigation/native";
import { Stack, useRouter } from "expo-router";
import { categories, cosmetics, banners, chips, usersay, offers } from "../../src/data/Proud";

import { Ionicons, MaterialIcons } from "@expo/vector-icons";
// import {
//   categories,
//   offer,
//   cosmetics,
//   banners,
//   chips,
//   usersay,
// } from "../../src/data/Proud";
import { useSSR } from "react-i18next";

type Product = {
  id: string;
  title: string;
  price: string;
  rating: number;
  distance: string;
  image: ImageSourcePropType;
};

const { width } = Dimensions.get("window");
  // const  = useRoutter();        // ✅ correct
  
export default function HomeScreen() {
const LOGO = require("../../assets/images/logo.png");
const AVATAR = require("../../assets/images/banner.png");
// const [selectedChip, setSelectedChip] = useState<string>("Trending");

const filteredCosmetics = useMemo(() => {
  switch (selectedChip) {
    case "Trending":
      return cosmetics.filter((c) => c.rating >= 4.5); // top rated
    case "Popular":
      return cosmetics.filter((c) => parseFloat(c.price.replace("₹", "")) < 800); // affordable
    case "New Arrivals":
      return cosmetics.slice(-5); // last 5 items
    case "Best Deals":
      return cosmetics.filter((c) => parseFloat(c.price.replace("₹", "")) <= 500); // low price
    default:
      return cosmetics;
  }
}, [selectedChip]);


function Dot({ active }: { active: boolean }) {
  return <View style={[styles.dot, active && styles.dotActive]} />;
}


  const [query, setQuery] = useState("");
  const [activeBanner, setActiveBanner] = useState(0);
//  const [selectedChip, setSelectedChip] = useState(chips[0]);
  const [selectedChip, setSelectedChip] = useState<string>("Trending"); // ✅ moved inside

  const scrollRef = useRef<ScrollView>(null);
  // const navigation = useNavigation(); // ✅ hook moved inside component
  

const groupedCosmetics = useMemo(() => {
  const rows: Product[][] = [];
  for (let i = 0; i < filteredCosmetics.length; i += 3) {
    rows.push(filteredCosmetics.slice(i, i + 3));
  }
  return rows;
}, [filteredCosmetics]);

  return (
    <>
      <Stack.Screen options={{ headerShown: false }} />

      <ScrollView style={styles.container} showsVerticalScrollIndicator={false}>
        {/* Header */}
        <View style={styles.header}>
          <Image source={LOGO} style={styles.logo} />
          <View style={styles.headerIcons}>
            <TouchableOpacity style={styles.iconBtn}>
              <Ionicons name="heart-outline" size={22} color="#ff2d55" />
            </TouchableOpacity>
            <TouchableOpacity style={styles.iconBtn}>
              <Ionicons name="cart-outline" size={22} color="#ff2d55" />
            </TouchableOpacity>
          </View>
        </View>

        {/* Search */}
        <View style={styles.searchBox}>
          <Ionicons name="search" size={18} color="#9AA0A6" />
          <TextInput
            placeholder="Search for products, brands or use for voice..."
            placeholderTextColor="#9AA0A6"
            value={query}
            onChangeText={setQuery}
            style={styles.searchInput}
          />
        </View>
        <View style={styles.searchActions}>
          <TouchableOpacity style={styles.searchActionBtn}>
            <Ionicons name="cloud-upload-outline" size={16} color="#555" />
            <Text style={styles.searchActionText}>Upload Image</Text>
          </TouchableOpacity>
          <TouchableOpacity style={styles.searchActionBtn}>
            <MaterialIcons name="keyboard-voice" size={16} color="#555" />
            <Text style={styles.searchActionText}>Voice Search</Text>
          </TouchableOpacity>
        </View>

        {/* Banner */}
        <View style={styles.bannerWrap}>
          <ScrollView
            ref={scrollRef}
            horizontal
            pagingEnabled
            showsHorizontalScrollIndicator={false}
            onScroll={(e) => {
              const idx = Math.round(e.nativeEvent.contentOffset.x / width);
              setActiveBanner(idx);
            }}
            scrollEventThrottle={16}
          >
            {banners.map((img, idx) => (
              <Image key={`banner-${idx}`} source={img} style={styles.bannerImg} />
            ))}

          </ScrollView>
          <View style={styles.dotsRow}>
            {banners.map((_, i) => (
              <Dot key={`dot-${i}`} active={i === activeBanner} />
            ))}
          </View>
        </View>

        {/* Top Category */}
        <View style={styles.sectionHeader}>
          <Text style={styles.sectionTitle}>Top Category</Text>
          <TouchableOpacity
            style={styles.viewAllRow}
            onPress={() =>
              router.push({
                pathname: "/(tabs)/explore",
                params: { name: "all" }, // 👈 special case
              })
            }

          >
            <Text style={styles.viewAll}>View All</Text>
            <Ionicons name="arrow-forward" size={16} color="#ff2d55" />
          </TouchableOpacity>
        </View>

        <FlatList
          data={categories}
          keyExtractor={(item, index) => `${item.id}-${index}`} // always unique


          horizontal
          showsHorizontalScrollIndicator={false}
          contentContainerStyle={{ paddingHorizontal: 12 }}
          renderItem={({ item }) => (
            <TouchableOpacity
              style={styles.catCard}
              onPress={() =>
                router.push({
                  pathname: "/(tabs)/explore",
                  params: { name: item.name },
                })
              }
            >
              <Image source={item.image} style={styles.catImage} />
              <Text style={styles.catTitle}>{item.name}</Text>
              <View style={styles.catBadge}>
                <Text style={styles.catBadgeText}>{item.name}</Text>
              </View>
            </TouchableOpacity>
          )}
        />




        {/* Special Offers */}
        <Text
          style={[styles.sectionTitle, { textAlign: "center", marginTop: 16 }]}
        >
          Special Offers
        </Text>

        <View style={styles.offerGrid}>
          {offers.map((offer) => (
            <TouchableOpacity
              key={offer.id}
              style={styles.offerCard}
              onPress={() => router.push(`/details/${offer.id}`)} // navigate to detail

            >
              <Image source={offer.image} style={styles.offerImage} />
              <View style={styles.offerLabel}>
                <Text style={styles.offerText}>{offer.title}</Text>
              </View>
            </TouchableOpacity>
          ))}
        </View>


        {/* Browse by Cosmetics */}
<View style={styles.sectionHeader}>
  <Text style={styles.sectionTitle}>Browse by Cosmetics</Text>
  <TouchableOpacity style={styles.viewAllRow}>
    <Text style={styles.viewAll}>View All</Text>
    <Ionicons name="arrow-forward" size={16} color="#ff2d55" />
  </TouchableOpacity>
</View>

<ScrollView
  horizontal
  showsHorizontalScrollIndicator={false}
  contentContainerStyle={{ paddingHorizontal: 12, gap: 8 }}
>
  {chips.map((c, i) => (
    <TouchableOpacity
      key={`chip-${i}-${c}`}
      style={[styles.chip, selectedChip === c && styles.chipActive]}  // ✅ dynamic highlight
      onPress={() => setSelectedChip(c)} // ✅ update selected chip
    >
      <Text
        style={[styles.chipText, selectedChip === c && styles.chipTextActive]} // ✅ dynamic text style
      >
        {c}
      </Text>
    </TouchableOpacity>
  ))}
</ScrollView>


        <View style={{ height: 12 }} />
        {groupedCosmetics.map((row, idx) => (
          <View key={`row-${idx}`} style={styles.cosmeticRow}>
            {row.map((p, i) => (   // 👈 fix: use (p, i)
              <TouchableOpacity
                key={`product-${p.id}-${i}`}   // 👈 now i is defined
                style={styles.productCard}
                onPress={() => router.push(`/details/${p.id}`)}
              >
                <View style={styles.productImageWrap}>
                  <Image source={p.image} style={styles.productImage} />
                </View>
                <Text style={styles.productTitle} numberOfLines={1}>
                  {p.title}
                </Text>
                <Text style={styles.productMeta}>
                  ☆ {p.rating} | {p.distance}
                </Text>
                <Text style={styles.productPrice}>{p.price}</Text>
              </TouchableOpacity>
            ))}
          </View>
        ))}


        {/* Why Choose Us */} 
        <Text
          style={[styles.sectionTitle, { textAlign: "center", marginTop: 24 }]}
        >
          Why Choose Us
        </Text>

        <View style={styles.featureCard}>
          <View style={styles.featureIconWrap}>
            <Ionicons name="rocket-outline" size={20} color="#ff2d55" />
          </View>
          <View style={{ flex: 1 }}>
            <Text style={styles.featureTitle}>Fast Delivery</Text>
            <Text style={styles.featureDesc}>
              We partner only with verified and top-rated suppliers.
            </Text>
          </View>
        </View>

        <View style={styles.featureCard}>
          <View style={styles.featureIconWrap}>
            <Ionicons name="pricetag-outline" size={20} color="#10B981" />
          </View>
          <View style={{ flex: 1 }}>
            <Text style={styles.featureTitle}>Transparent Pricing</Text>
            <Text style={styles.featureDesc}>
              No hidden fees – upfront prices from trusted sellers.
            </Text>
          </View>
        </View>

        <View style={styles.featureCard}>
          <View style={styles.featureIconWrap}>
            <Ionicons
              name="shield-checkmark-outline"
              size={20}
              color="#3B82F6"
            />
          </View>
          <View style={{ flex: 1 }}>
            <Text style={styles.featureTitle}>Trusted Customers</Text>
            <Text style={styles.featureDesc}>
              We partner only with verified and top-rated suppliers.
            </Text>
          </View>
        </View>

        {/* Testimonials */}
        <Text
          style={[styles.sectionTitle, { textAlign: "center", marginTop: 24 }]}
        >
          What Our Users Say
        </Text>

        <ScrollView
          horizontal
          showsHorizontalScrollIndicator={false}
          contentContainerStyle={{ paddingHorizontal: 12, gap: 12 }}
        >
          {usersay.map((u, idx) => (
            <View key={`user-${u.name}-${idx}`} style={styles.testimonialCard}>
              <Image source={u.image} style={styles.avatar} />
              <Text style={styles.testRole}>{u.profession}</Text>
              <Text style={styles.testName}>{u.name}</Text>
              <Text style={styles.testText}>{u.review}</Text>
            </View>
          ))}
        </ScrollView>

        <Text style={styles.copy}>
          © 2015–2025 SmartDesiDukan Online Pvt. Ltd. (v7.2.4 build)
        </Text>
        <View style={{ height: 40 }} />
      </ScrollView>
    </>
  );
}

// ---------- Styles ----------
const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: "#fff" },

  // header
  header: {
    flexDirection: "row",
    alignItems: "center",
    paddingHorizontal: 6,
    paddingTop: 12,
    paddingBottom: 6,
    justifyContent: "space-between",
  },
  logo: { width: 130, height: 66, resizeMode: "contain" },
  headerIcons: { flexDirection: "row", gap: 6 },
  iconBtn: {
    width: 76,
    height: 76,
    borderRadius: 18,
    alignItems: "center",
    justifyContent: "center",
    backgroundColor: "#fff",
    shadowColor: "#000",
    shadowOpacity: 0.06,
    shadowRadius: 6,
    elevation: 1,
  },

  // search
  searchBox: {
    marginHorizontal: 12,
    flexDirection: "row",
    alignItems: "center",
    gap: 8,
    backgroundColor: "#F3F4F6",
    borderRadius: 12,
    paddingHorizontal: 12,
    height: 48,
  },
  searchInput: { flex: 1, fontSize: 14, color: "#111" },
  searchActions: {
    flexDirection: "row",
    gap: 10,
    paddingHorizontal: 16,
    marginTop: 8,
  },
  searchActionBtn: {
    flexDirection: "row",
    alignItems: "center",
    gap: 6,
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 20,
    backgroundColor: "#F8F9FA",
  },
  searchActionText: { color: "#444", fontSize: 12, fontWeight: "600" },

  // banner
  bannerWrap: { marginTop: 16 },
  bannerImg: {
    width,
    height: 160,
    resizeMode: "cover",
  },
  dotsRow: {
    flexDirection: "row",
    justifyContent: "center",
    gap: 6,
    marginTop: 6,
  },
  dot: { width: 6, height: 6, borderRadius: 3, backgroundColor: "#e5e7eb" },
  dotActive: { backgroundColor: "#ff2d55" },

  // sections
  sectionHeader: {
    marginTop: 18,
    paddingHorizontal: 12,
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },
  sectionTitle: { fontSize: 18, fontWeight: "800", color: "#222" },
  viewAllRow: { flexDirection: "row", alignItems: "center", gap: 6 },
  viewAll: { color: "#ff2d55", fontWeight: "700" },

  // categories
  catCard: {
    width: 120,
    height: 150,
    marginRight: 10,
    borderRadius: 16,
    backgroundColor: "#fff",
    padding: 8,
    alignItems: "center",
    justifyContent: "flex-start",
    elevation: 1,
    shadowColor: "#000",
    shadowOpacity: 0.05,
    shadowRadius: 5,
  },
  catImage: {
    width: "100%",
    height: 95,
    resizeMode: "cover",
    borderRadius: 12,
  },
  catTitle: { marginTop: 6, fontWeight: "800", color: "#222" },
  catBadge: {
    position: "absolute",
    bottom: 8,
    left: 8,
    right: 8,
    backgroundColor: "#ff2d55",
    paddingVertical: 6,
    borderRadius: 10,
    alignItems: "center",
  },
  catBadgeText: { color: "#fff", fontWeight: "900" },

  // offers
  offerGrid: {
    paddingHorizontal: 12,
    marginTop: 12,
    flexDirection: "row",
    flexWrap: "wrap",
    justifyContent: "space-between",
    rowGap: 12,
  },
  offerCard: {
    width: (width - 12 * 2 - 12) / 2,
    height: 160,
    borderRadius: 16,
    backgroundColor: "#fff",
    overflow: "hidden",
    elevation: 1,
    shadowColor: "#000",
    shadowOpacity: 0.05,
    shadowRadius: 5,
  },
  offerImage: { width: "100%", height: "100%", resizeMode: "cover" },
  offerLabel: {
    position: "absolute",
    bottom: 10,
    left: 10,
    right: 10,
    backgroundColor: "rgba(0,0,0,0.65)",
    borderRadius: 10,
    paddingVertical: 8,
    alignItems: "center",
  },
  offerText: { color: "#fff", fontWeight: "900" },

  // chips + cosmetics
  chip: {
    paddingHorizontal: 14,
    paddingVertical: 8,
    borderRadius: 16,
    backgroundColor: "#F3F4F6",
  },
  chipActive: { backgroundColor: "#ffeff3" },
  chipText: { color: "#444", fontWeight: "600" },
  chipTextActive: { color: "#ff2d55" },
  cosmeticRow: {
    flexDirection: "row",
    gap: 12,
    paddingHorizontal: 12,
    marginBottom: 12,
  },
  productCard: {
    flex: 1,
    backgroundColor: "#fff",
    borderRadius: 14,
    padding: 8,
    elevation: 1,
    shadowColor: "#000",
    shadowOpacity: 0.05,
    shadowRadius: 5,
  },
  productImageWrap: {
    height: 90,
    borderRadius: 10,
    overflow: "hidden",
    backgroundColor: "#fafafa",
    marginBottom: 6,
  },
  productImage: { width: "100%", height: "100%", resizeMode: "cover" },
  productTitle: { fontWeight: "800", color: "#333" },
  productMeta: { color: "#666", fontSize: 12, marginTop: 2 },
  productPrice: { fontWeight: "900", marginTop: 6 },

  // features
  featureCard: {
    marginTop: 12,
    marginHorizontal: 12,
    backgroundColor: "#fff",
    borderRadius: 16,
    padding: 14,
    flexDirection: "row",
    gap: 12,
    elevation: 1,
    shadowColor: "#000",
    shadowOpacity: 0.05,
    shadowRadius: 5,
  },
  featureIconWrap: {
    width: 36,
    height: 36,
    borderRadius: 10,
    backgroundColor: "#F3F4F6",
    alignItems: "center",
    justifyContent: "center",
  },
  featureTitle: { fontWeight: "900", color: "#222" },
  featureDesc: { color: "#666", marginTop: 2, lineHeight: 18 },

  // testimonials
  testimonialCard: {
    width: width * 0.72,
    backgroundColor: "#fff",
    borderRadius: 16,
    padding: 14,
    elevation: 1,
    shadowColor: "#000",
    shadowOpacity: 0.05,
    shadowRadius: 5,
  },
  avatar: { width: 40, height: 40, borderRadius: 20 },
  testRole: { color: "#888", fontSize: 12 },
  testName: { fontWeight: "900", color: "#222" },
  testText: { marginTop: 10, color: "#444", lineHeight: 18 },

  // footer
  copy: {
    textAlign: "center",
    color: "#999",
    marginTop: 10,
    fontSize: 12,
  },
});


