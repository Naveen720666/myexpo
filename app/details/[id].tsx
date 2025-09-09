import React, { useContext } from "react";
import { View, Text, Image, ScrollView, TouchableOpacity, StyleSheet } from "react-native";
import { Stack, useLocalSearchParams, useRouter } from "expo-router";
import { products } from "../../src/data/Proud";
// import { useCart } from "../../src/Context/CartContext";
import { useCart } from "../../src/Context/CartContext"; // ✅ closing quote और ; होना चाहिए



export default function DetailsScreen() {
  const router = useRouter();
  const { addToCart } = useCart(); // ✅ hook use

  const { id } = useLocalSearchParams<{ id: string }>();
  const item = products.find((p) => p.id === id);

  if (!item) return <Text style={{ textAlign: "center", marginTop: 50 }}>Item not found</Text>;

  const handleAddToCart = () => {
    addToCart({
      id: item.id,
      name: item.name,
      price: item.price,
      image: item.image,
    });

    router.push("/(tabs)/cart"); // navigate to cart
  };

  return (
    <>
      <Stack.Screen options={{ title: item.name }} />
      <ScrollView contentContainerStyle={styles.container}>
        <Image source={item.image} style={styles.image} />
        <Text style={styles.title}>{item.name}</Text>
        <Text style={styles.text}>Price: ₹{item.price}</Text>
        <Text style={styles.text}>Rating: {item.rating}</Text>
        <TouchableOpacity style={styles.addCart} onPress={handleAddToCart}>
          <Text style={{ color: "#fff", textAlign: "center", fontWeight: "bold" }}>Add To Cart</Text>
        </TouchableOpacity>
      </ScrollView>
    </>
  );
}

const styles = StyleSheet.create({
  container: { padding: 20, alignItems: "center" },
  image: { width: "100%", height: 280, borderRadius: 10, marginBottom: 16 },
  title: { fontSize: 24, fontWeight: "bold", marginBottom: 10 },
  text: { fontSize: 16, marginVertical: 4 },
  addCart: { marginTop: 10, backgroundColor: "#578a72", padding: 12, borderRadius: 8 },
});
