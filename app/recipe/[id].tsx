import { COLORS } from "@/constants/theme";
import { addFavorites, removeFavorites } from "@/redux/favoritesSlice";
import { RootState } from "@/redux/store";
import { Ionicons } from "@expo/vector-icons";
import { router, useLocalSearchParams } from "expo-router";
import React from "react";
import {
  Image,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  View,
} from "react-native";
import { useDispatch, useSelector } from "react-redux";

export default function RecipeDetail() {
  const { id, title, image } = useLocalSearchParams();
  const dispatch = useDispatch();
  const favorites = useSelector((state: RootState) => state.favorites.items);
  const isFav = favorites.some((r) => r.id === Number(id));

  const toggleFavorite = () => {
    if (isFav) dispatch(removeFavorites(Number(id)));
    else
      dispatch(
        addFavorites({
          id: Number(id),
          title: title as string,
          image: image as string,
        })
      );
  };
  return (
    <ScrollView contentContainerStyle={styles.container}>
      {/* Header */}
      <View style={styles.header}>
        <Pressable
          style={{
            flexDirection: "row",
            justifyContent: "space-between",
            padding: 10,
          }}
        >
          <Ionicons
            onPress={() => router.back()}
            name="arrow-back"
            size={34}
            color={COLORS.light}
          />
          <Ionicons
            onPress={toggleFavorite}
            name="heart-circle"
            size={40}
            color={isFav ? COLORS.primary : COLORS.light}
          />
        </Pressable>

        <Image
          source={require("../../assets/images/kremalimantar.png")}
          style={styles.image}
        />
      </View>

      {/* Title */}
      <View style={styles.titleContainer}>
        <Text style={{ fontWeight: "900", fontSize: 28, marginBottom: 10 }}>
          Kremalı Mantar Çorbası {id}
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
          <Text style={{ fontSize: 20, fontWeight: "800" }}>Tuz</Text>
          <Text style={{ fontSize: 12, fontWeight: "thin", color: "gray" }}>
            1 Çay Kaşığı
          </Text>
        </View>

        <View style={styles.ingredientsItem}>
          <Text style={{ fontSize: 20, fontWeight: "800" }}>Karabiber</Text>
          <Text style={{ fontSize: 12, fontWeight: "thin", color: "gray" }}>
            1 Çay Kaşığı
          </Text>
        </View>
      </View>

      {/* How to do it */}
      <View style={styles.howToDoIt}>
        <Text style={{ fontSize: 24, fontWeight: "bold" }}>Yapılışı</Text>
        <Text style={styles.howToDoItText}>
          1. Tavuk göğsünü küp küp doğrayın.
        </Text>
        <Text style={styles.howToDoItText}>
          2. Soğan ve sarmısağı ince ince doğrayın.
        </Text>
        <Text style={styles.howToDoItText}>3. Mantarları dilimleyin.</Text>
        <Text style={styles.howToDoItText}>
          4. Tavayı zeytinyağı ile ısıtın ve tavukları kavurun.
        </Text>
        <Text style={styles.howToDoItText}>
          5. Soğan ve sarmısağı ekleyip pembeleşinceye kadar kavurun.
        </Text>
        <Text style={styles.howToDoItText}>
          6. Mantarları ekleyip suyunu çekene kadar kavurun.
        </Text>
        <Text style={styles.howToDoItText}>7. Kremayı ekleyip karıştırın.</Text>
        <Text style={styles.howToDoItText}>
          8. Tuz ve karabiber ile tatlandırın.
        </Text>
        <Text style={styles.howToDoItText}>9. Kıvam alınca ocaktan alın.</Text>
      </View>

      {/* Nutritional values */}
      <View style={styles.nutritionalValues}>
        <Text style={{ fontSize: 24, fontWeight: "bold" }}>
          Besin Değerleri{" "}
          <Text style={{ fontSize: 16, fontWeight: "normal" }}>
            (1 porsiyon)
          </Text>
        </Text>

        <View style={styles.nutritionalValuesContainer}>
          <View style={styles.nutritionalValuesItem}>
            <Text style={{ color: "gray", fontSize: 17 }}>Kalori</Text>
            <Text style={{ fontSize: 17, fontWeight: "bold" }}>450 kcal</Text>
          </View>

          <View style={styles.nutritionalValuesItem}>
            <Text style={{ color: "gray", fontSize: 17 }}>Protein</Text>
            <Text style={{ fontSize: 17, fontWeight: "bold" }}>35g</Text>
          </View>

          <View style={styles.nutritionalValuesItem}>
            <Text style={{ color: "gray", fontSize: 17 }}>Yağ</Text>
            <Text style={{ fontSize: 17, fontWeight: "bold" }}>25g</Text>
          </View>

          <View style={styles.nutritionalValuesItem}>
            <Text style={{ color: "gray", fontSize: 17 }}>Karbonhidrat</Text>
            <Text style={{ fontSize: 17, fontWeight: "bold" }}>10g</Text>
          </View>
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
  howToDoIt: {
    padding: 30,
    gap: 8,
  },
  howToDoItText: {
    fontSize: 16,
    fontWeight: "500",
  },
  nutritionalValues: {
    padding: 30,
  },
  nutritionalValuesContainer: {
    backgroundColor: COLORS.light,
    padding: 10,
    borderRadius: 10,
  },
  nutritionalValuesItem: {
    padding: 8,
    flexDirection: "row",
    justifyContent: "space-between",
    borderBottomWidth: 1,
    borderColor: COLORS.gray,
  },
});
