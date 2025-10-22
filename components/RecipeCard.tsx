import { COLORS } from "@/constants/theme";
import { router } from "expo-router";
import React from "react";
import { Image, Pressable, StyleSheet, Text } from "react-native";

type Props = {
  recipe: any;
  width: number;
};

export default function RecipeCard({ recipe, width }: Props) {
  return (
    <Pressable
      style={[styles.card, { width }]}
      onPress={() => router.push(`/recipe/${recipe.id}`)}
    >
      <Image
        source={require("../assets/images/kremalimantar.png")}
        style={styles.image}
      />
      <Text style={styles.title}>Kremali Mantar Corbasi {recipe.id}</Text>
      <Text style={styles.desc}>Zengin ve doyurucu bir corba</Text>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  card: {
    flexGrow: 0,
    flexShrink: 0,
    padding: 8,
    marginBottom: 10,
    backgroundColor: "#cac7c710",
    borderRadius: 15,
  },
  image: {
    width: "100%",
    height: 150,
    borderRadius: 15,
  },
  title: {
    fontWeight: "bold",
    fontSize: 16,
    color: COLORS.dark,
  },
  desc: {
    fontSize: 12,
    color: "gray",
  },
});
