import axios from "axios";

const API_KEY = "d5cad881392243ff883881d41e0e586d";
const BASE_URL = "https://api.spoonacular.com/recipes";

export const getRandomRecipes = async () => {
  const res = await axios.get(`${BASE_URL}/random`, {
    params: {
      number: 20,
      apiKey: API_KEY,
    },
  });

  return res.data;
};
