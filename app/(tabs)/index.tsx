import { getRandomRecipes } from "@/api/recipeApi";
import { COLORS } from "@/constants/theme";
import FontAwesome from "@expo/vector-icons/FontAwesome";
import React, { useEffect, useState } from "react";
import { StyleSheet, Text, TextInput, View } from "react-native";
import DropDownPicker from "react-native-dropdown-picker";

export default function Index() {
  const [randomRecipes, setRandomReciper] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);

  const [searchText, onChangeSearchText] = useState("Tarif ara");

  const [kategoriOpen, setKategoriOpen] = useState(false);
  const [kategoriValue, setKategoriValue] = useState<string | null>(null);
  const [kategoriItems, setKategoriItems] = useState([
    { label: "Kategori1", value: "kategori1" },
    { label: "Kategori2", value: "kategori2" },
  ]);

  const [beslenmeOpen, setBeslenmeOpen] = useState(false);
  const [beslenmeValue, setBeslenmeValue] = useState<string[] | null>(null);
  const [beslenmeItems, setBeslenmeItems] = useState([
    { label: "Beslenme1", value: "beslenme1" },
    { label: "Beslenme2", value: "beslenme2" },
  ]);

  useEffect(() => {
    const fetchRandom = async () => {
      setLoading(true);

      try {
        const data = await getRandomRecipes();
        setRandomReciper(data);
        console.log(data);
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
          <DropDownPicker
            containerStyle={styles.filter}
            dropDownContainerStyle={{ backgroundColor: COLORS.light }}
            open={kategoriOpen}
            value={kategoriValue}
            items={kategoriItems}
            setOpen={setKategoriOpen}
            setItems={setKategoriItems}
            setValue={setKategoriValue}
            placeholder="Kategori"
          />

          <DropDownPicker
            containerStyle={styles.filter}
            dropDownContainerStyle={{ backgroundColor: COLORS.light }}
            multiple={true}
            min={0}
            max={2}
            open={beslenmeOpen}
            value={beslenmeValue}
            items={beslenmeItems}
            setOpen={setBeslenmeOpen}
            setItems={setBeslenmeItems}
            setValue={setBeslenmeValue}
            placeholder="Beslenme"
          />
        </View>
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
    gap: 20,
  },
  filter: {
    width: 125,
    backgroundColor: COLORS.gray,
    borderWidth: 0,
    borderRadius: 10,
  },
});
