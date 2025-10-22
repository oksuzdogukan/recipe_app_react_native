import { loadFavoritesFromStorage, setFavorites } from "@/redux/favoritesSlice";
import { store } from "@/redux/store";
import { Stack } from "expo-router";
import { useEffect } from "react";
import { SafeAreaProvider, SafeAreaView } from "react-native-safe-area-context";
import { Provider, useDispatch } from "react-redux";

const LoadFavoritesOnStart = () => {
  const dispatch = useDispatch();

  useEffect(() => {
    const load = async () => {
      const storedFavorites = await loadFavoritesFromStorage();
      dispatch(setFavorites(storedFavorites));
    };

    load();
  }, []);

  return <Stack screenOptions={{ headerShown: false }} />;
};

export default function RootLayout() {
  return (
    <SafeAreaProvider>
      <SafeAreaView style={{ flex: 1, backgroundColor: "#000" }}>
        <Provider store={store}>
          <LoadFavoritesOnStart />
        </Provider>
      </SafeAreaView>
    </SafeAreaProvider>
  );
}
