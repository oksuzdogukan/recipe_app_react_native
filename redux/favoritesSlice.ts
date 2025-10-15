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

export const favoritesSlice = createSlice({
  name: "favorite",
  initialState,
  reducers: {
    addFavorites: (state, action: PayloadAction<Recipe>) => {
      // id ye esitse diziye ekler
      const exists = state.items.find((r) => r.id === action.payload.id);
      if (!exists) state.items.push(action.payload);
    },
    removeFavoriter: (state, action: PayloadAction<number>) => {
      // id ye esit olani diziden cikarir
      state.items = state.items.filter((r) => r.id !== action.payload);
    },
  },
});

export const { addFavorites } = favoritesSlice.actions;

export default favoritesSlice.reducer;
