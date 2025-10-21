import DropdownComponent from "@/components/DropdownFilter";
import RecipeCard from "@/components/RecipeCard";
import { COLORS } from "@/constants/theme";
import FontAwesome from "@expo/vector-icons/FontAwesome";
import React, { useEffect, useState } from "react";
import {
  Dimensions,
  FlatList,
  StyleSheet,
  Text,
  TextInput,
  View,
} from "react-native";

const { width } = Dimensions.get("window");
const CARD_WIDTH = (width - 48) / 2;

export default function Index() {
  const [randomRecipes, setRandomReciper] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);

  const [searchText, onChangeSearchText] = useState("Tarif ara");

  const dataCategory = [
    { label: "Kategori 1", value: "1" },
    { label: "Kategori 2", value: "2" },
    { label: "Kategori 3", value: "3" },
    { label: "Kategori 4", value: "4" },
    { label: "Kategori 5", value: "5" },
    { label: "Kategori 6", value: "6" },
    { label: "Kategori 7", value: "7" },
    { label: "Kategori 8", value: "8" },
  ];

  const dataBeslenme = [
    { label: "Beslenme 1", value: "1" },
    { label: "Beslenme 2", value: "2" },
    { label: "Beslenme 3", value: "3" },
    { label: "Beslenme 4", value: "4" },
    { label: "Beslenme 5", value: "5" },
    { label: "Beslenme 6", value: "6" },
    { label: "Beslenme 7", value: "7" },
    { label: "Beslenme 8", value: "8" },
  ];

  const dataDiet = [
    { label: "Diet 1", value: "1" },
    { label: "Diet 2", value: "2" },
    { label: "Diet 3", value: "3" },
    { label: "Diet 4", value: "4" },
    { label: "Diet 5", value: "5" },
    { label: "Diet 6", value: "6" },
    { label: "Diet 7", value: "7" },
    { label: "Diet 8", value: "8" },
  ];

  useEffect(() => {
    const fetchRandom = async () => {
      setLoading(true);

      try {
        // const data = await getRandomRecipes();
        // setRandomReciper(data);
        // console.log(data);
      } catch (error) {
        setErrorMsg("Tarifler Alinamadi");
      } finally {
        setLoading(false);
      }
    };

    fetchRandom();
  }, []);

  return (
    <View style={styles.container}>
      {/* Header */}
      <View style={styles.header}>
        <Text style={{ fontSize: 28, fontWeight: "bold" }}>Tarifler</Text>

        {/* Input Area */}
        <View style={styles.inputContainer}>
          <FontAwesome
            name="search"
            size={24}
            color="black"
            style={{ marginRight: 10 }}
          />
          <TextInput
            style={styles.input}
            onChangeText={onChangeSearchText}
            value={searchText}
          />
        </View>

        {/* Filter Area */}
        <View style={styles.filterContainer}>
          <DropdownComponent data={dataCategory} placeholder="Kategori" />
          <DropdownComponent data={dataBeslenme} placeholder="Beslenme" />
          <DropdownComponent data={dataDiet} placeholder="Diyet" />
        </View>
      </View>

      {/* Recipes Section */}
      <View style={styles.recipeSection}>
        <FlatList
          data={[
            {
              id: "41",
              title: "corba",
            },
            {
              id: "42",
              title: "ymeek",
            },
            {
              id: "43",
              title: "ymeek",
            },
            {
              id: "44",
              title: "ymeek",
            },
            {
              id: "45",
              title: "ymeek",
            },
            {
              id: "45",
              title: "ymeek",
            },
          ]}
          keyExtractor={(item) => item.id.toString()}
          numColumns={2}
          columnWrapperStyle={{
            justifyContent: "space-between",
            marginBottom: 16,
          }}
          contentContainerStyle={{
            paddingHorizontal: 20,
            paddingBottom: 350,
          }}
          renderItem={({ item }) => (
            <RecipeCard recipe={item} width={CARD_WIDTH} />
          )}
        />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: COLORS.light,
  },
  header: {
    paddingHorizontal: 20,
    paddingVertical: 30,
  },
  inputContainer: {
    flexDirection: "row",
    alignItems: "center",
    height: 60,
    marginVertical: 20,
    paddingHorizontal: 20,
    backgroundColor: COLORS.gray,
    borderRadius: 20,
  },
  input: {
    width: "100%",
  },
  filterContainer: {
    flexDirection: "row",
    justifyContent: "center",
  },
  recipeSection: {},
});
