import AsyncStorage from "@react-native-async-storage/async-storage";
import { createSlice, PayloadAction } from "@reduxjs/toolkit";

interface Recipe {
  id: number;
  title: string;
  image: string;
}

interface FavoritesState {
  items: Recipe[];
}

const initialState: FavoritesState = {
  items: [],
};

// Storage ye kaydetme
const saveFavoritesStorage = async (items: Recipe[]) => {
  try {
    await AsyncStorage.setItem("favorites", JSON.stringify(items));
  } catch (error) {
    console.log(error);
  }
};

// Storage den yukleme
export const loadFavoritesFromStorage = async (): Promise<Recipe[]> => {
  try {
    const stored = await AsyncStorage.getItem("favorites");
    return stored ? JSON.parse(stored) : [];
  } catch (error) {
    console.log(error);
    return [];
  }
};

export const favoritesSlice = createSlice({
  name: "favorite",
  initialState,
  reducers: {
    setFavorites: (state, action: PayloadAction<Recipe[]>) => {
      state.items = action.payload;
    },
    addFavorites: (state, action: PayloadAction<Recipe>) => {
      // id ye esitse diziye ekler
      const exists = state.items.find((r) => r.id === action.payload.id);
      if (!exists) {
        state.items.push(action.payload);
        saveFavoritesStorage(state.items);
      }
    },
    removeFavorites: (state, action: PayloadAction<number>) => {
      // id ye esit olani diziden cikarir
      state.items = state.items.filter((r) => r.id !== action.payload);
      saveFavoritesStorage(state.items);
    },
  },
});

export const { addFavorites, removeFavorites, setFavorites } =
  favoritesSlice.actions;

export default favoritesSlice.reducer;
