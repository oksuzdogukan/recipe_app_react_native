import { COLORS } from "@/constants/theme";
import { Ionicons } from "@expo/vector-icons";
import { router } from "expo-router";
import React from "react";
import {
  Image,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  View,
} from "react-native";

export default function RecipeDetail() {
  return (
    <ScrollView contentContainerStyle={styles.container}>
      {/* Header */}
      <View style={styles.header}>
        <Pressable
          onPress={() => router.back()}
          style={{
            flexDirection: "row",
            justifyContent: "space-between",
            padding: 10,
          }}
        >
          <Ionicons name="arrow-back" size={34} color={COLORS.light} />
          <Ionicons name="heart-circle" size={40} color={COLORS.light} />
        </Pressable>

        <Image
          source={require("../../assets/images/kremalimantar.png")}
          style={styles.image}
        />
      </View>

      {/* Title */}
      <View style={styles.titleContainer}>
        <Text style={{ fontWeight: "900", fontSize: 28, marginBottom: 10 }}>
          Kremalı Mantar Çorbası
        </Text>
        <Text style={{ fontSize: 14 }}>
          Kış sofralarına sıcaklık katan, kremalı kıvamı ile mantar sevdiren
          mantar çorbası tarifi... Bu tarifte akla ilk gelen kültür mantarı
          kullanmak olsa da arzu ettiğiniz kayın, kestane vb. mantarlar ile de
          çorbayı hazırlayabilirsiniz.
        </Text>
      </View>

      {/* Ingredients */}
      <View style={styles.ingredients}>
        <View style={styles.ingredientsItem}>
          <Text style={{ fontSize: 20, fontWeight: "800" }}>Mantar</Text>
          <Text style={{ fontSize: 12, fontWeight: "thin", color: "gray" }}>
            400gr
          </Text>
        </View>

        <View style={styles.ingredientsItem}>
          <Text style={{ fontSize: 20, fontWeight: "800" }}>Su</Text>
          <Text style={{ fontSize: 12, fontWeight: "thin", color: "gray" }}>
            3.5 su bardağı
          </Text>
        </View>

        <View style={styles.ingredientsItem}>
          <Text style={{ fontSize: 20, fontWeight: "800" }}>Soğan</Text>
          <Text style={{ fontSize: 12, fontWeight: "thin", color: "gray" }}>
            1 Adet
          </Text>
        </View>

        <View style={styles.ingredientsItem}>
          <Text style={{ fontSize: 20, fontWeight: "800" }}>Un</Text>
          <Text style={{ fontSize: 12, fontWeight: "thin", color: "gray" }}>
            1 Yemek kaşığı
          </Text>
        </View>

        <View style={styles.ingredientsItem}>
          <Text style={{ fontSize: 20, fontWeight: "800" }}>Sıvıyağ</Text>
          <Text style={{ fontSize: 12, fontWeight: "thin", color: "gray" }}>
            3 Yemek kaşığı
          </Text>
        </View>

        <View style={styles.ingredientsItem}>
          <Text style={{ fontSize: 20, fontWeight: "800" }}>Tereyağ</Text>
          <Text style={{ fontSize: 12, fontWeight: "thin", color: "gray" }}>
            1 Yemek kaşığı
          </Text>
        </View>

        <View style={styles.ingredientsItem}>
          <Text style={{ fontSize: 20, fontWeight: "800" }}>Tavuk</Text>
          <Text style={{ fontSize: 12, fontWeight: "thin", color: "gray" }}>
            500gr
          </Text>
        </View>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    // flex: 1,
    backgroundColor: COLORS.grayLight,
  },
  header: {
    height: 250,
    width: "100%",
    // padding: 15,
  },
  image: {
    position: "absolute",
    zIndex: -1,
    width: "100%",
    height: "100%",
    borderTopRightRadius: 0,
    borderTopLeftRadius: 0,
    borderRadius: 20,
  },
  titleContainer: {
    padding: 20,
  },
  ingredients: {
    paddingHorizontal: 20,
    gap: 10,
    flexDirection: "row",
    flexWrap: "wrap",
    justifyContent: "space-between",
  },
  ingredientsItem: {
    backgroundColor: COLORS.light,
    height: 90,
    width: "45%",
    justifyContent: "center",
    alignItems: "center",
    padding: 30,
    borderRadius: 10,
  },
});
