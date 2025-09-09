import React, { useState } from "react";
import { View, Text, FlatList, StyleSheet, Image, TextInput, TouchableOpacity } from "react-native";
import { useLocalSearchParams, router, Stack } from "expo-router";
import { products } from "../../src/data/Proud";

export default function CategoryScreen() {
  const { name } = useLocalSearchParams<{ name: string }>();
  const [search, setSearch] = useState("");

  const filtered = products.filter(
    (p) =>
      (name?.toLowerCase() === "all" || p.category.toLowerCase() === name?.toLowerCase()) &&
      p.name.toLowerCase().includes(search.toLowerCase())
  );

  const renderItem = ({ item }: { item: typeof products[0] }) => (
    <TouchableOpacity
      style={styles.itemContainer}
      onPress={() =>
        router.push({
          pathname: "/details/[id]",
          params: { id: item.id },
        })
      }
    >
      <View style={styles.itemImage}>
        <Image source={item.image} style={styles.image} />
      </View>
      <Text style={styles.itemName}>{item.name}</Text>
      <Text style={styles.itemPrice}>₹{item.price}</Text>
      <Text style={styles.itemRating}>⭐ {item.rating}</Text>
    </TouchableOpacity>
  );

  return (
    <View style={styles.container}>
      <Stack.Screen options={{ title: `Category: ${name}` }} />
      <TextInput
        style={styles.searchBar}
        placeholder={`Search in ${name}...`}
        value={search}
        onChangeText={setSearch}
      />
      {filtered.length === 0 ? (
        <Text style={{ textAlign: "center", marginTop: 20 }}>No products found in {name}</Text>
      ) : (
        <FlatList
          data={filtered}
          renderItem={renderItem}
            keyExtractor={(item, index) => `${item.id}-${index}`}  // ensures uniqueness

          numColumns={2}
          contentContainerStyle={styles.list}
        />
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, paddingTop: 50, paddingHorizontal: 10 },
  searchBar: {
    height: 50,
    paddingHorizontal: 15,
    borderRadius: 10,
    borderWidth: 1,
    borderColor: "#ccc",
    marginBottom: 15,
  },
  list: { paddingHorizontal: 5 },
  itemContainer: {
    flex: 1,
    backgroundColor: "#f9f9f9",
    margin: 5,
    borderRadius: 10,
    padding: 10,
    alignItems: "center",
  },
  itemImage: { width: 150, height: 150, borderRadius: 10, marginBottom: 10, overflow: "hidden" },
  image: { width: "100%", height: "100%", resizeMode: "cover" },
  itemName: { fontWeight: "bold", fontSize: 16, marginBottom: 5, textAlign: "center" },
  itemPrice: { color: "#888", marginBottom: 5 },
  itemRating: { color: "#ff9900" },
});
