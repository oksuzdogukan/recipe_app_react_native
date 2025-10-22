import RecipeCard from "@/components/RecipeCard";
import { COLORS } from "@/constants/theme";
import { RootState } from "@/redux/store";
import { Ionicons } from "@expo/vector-icons";
import { router } from "expo-router";
import React from "react";
import { Dimensions, ScrollView, StyleSheet, Text, View } from "react-native";
import { useSelector } from "react-redux";

const { width } = Dimensions.get("window");
const CARD_WIDTH = (width - 48) / 2;

export default function Favorites() {
  const favorites = useSelector((state: RootState) => state.favorites.items);
  return (
    <View style={styles.container}>
      {/* Header */}
      <View style={styles.header}>
        <Ionicons
          onPress={() => router.back()}
          name="arrow-back"
          size={34}
          color={COLORS.dark}
        />
        <Text style={styles.title}>Favoriler</Text>
      </View>

      {/* Favorites */}
      <ScrollView contentContainerStyle={styles.favorites}>
        <View style={styles.grid}>
          {favorites.map((fav) => (
            <View key={fav.id} style={styles.card}>
              <RecipeCard recipe={fav} width={CARD_WIDTH} />
            </View>
          ))}
        </View>
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  header: {
    flexDirection: "row",
    paddingHorizontal: 20,
    paddingVertical: 15,
  },
  title: {
    fontSize: 24,
    color: COLORS.primary,
    fontWeight: "bold",
    marginLeft: "27%",
    marginBottom: 30,
  },
  favorites: {},
  grid: {
    flexDirection: "row",
    flexWrap: "wrap",
    justifyContent: "space-between",
  },
  card: {
    width: "50%",
    marginBottom: 10,
    borderRadius: 10,
    justifyContent: "center",
    alignItems: "center",
  },
});
