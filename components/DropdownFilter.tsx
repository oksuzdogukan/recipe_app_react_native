import { COLORS } from "@/constants/theme";
import React, { useState } from "react";
import { StyleSheet } from "react-native";
import { Dropdown } from "react-native-element-dropdown";

// const data = [
//   { label: "Kategori 1", value: "1" },
//   { label: "Kategori 2", value: "2" },
//   { label: "Kategori 3", value: "3" },
//   { label: "Kategori 4", value: "4" },
//   { label: "Kategori 5", value: "5" },
//   { label: "Kategori 6", value: "6" },
//   { label: "Kategori 7", value: "7" },
//   { label: "Kategori 8", value: "8" },
// ];

interface DropdownItem {
  label: string;
  value: string;
}

interface DropdownComponentProps {
  data: DropdownItem[];
  placeholder?: string;
}

const DropdownComponent: React.FC<DropdownComponentProps> = ({
  data,
  placeholder,
}) => {
  const [value, setValue] = useState<string | null>(null);

  return (
    <Dropdown
      style={styles.dropdown}
      placeholderStyle={styles.placeholderStyle}
      selectedTextStyle={styles.selectedTextStyle}
      containerStyle={{ borderRadius: 20 }}
      data={data}
      maxHeight={300}
      labelField="label"
      valueField="value"
      placeholder={placeholder}
      searchPlaceholder="Search..."
      value={value}
      onChange={(item) => {
        setValue(item.value);
      }}
    />
  );
};

export default DropdownComponent;

const styles = StyleSheet.create({
  dropdown: {
    margin: 5,
    height: 50,
    backgroundColor: COLORS.gray,
    padding: 10,
    borderRadius: 20,
    width: "33%",
  },
  icon: {
    marginRight: 5,
  },
  placeholderStyle: {
    fontWeight: "bold",
    textAlign: "center",
    fontSize: 13,
  },
  selectedTextStyle: {
    fontSize: 12,
    textAlign: "center",
    fontWeight: "bold",
  },
});
