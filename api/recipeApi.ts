import axios from "axios";

const API_KEY = "531d6109168444fc9f40c9c33dd0efc7";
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
