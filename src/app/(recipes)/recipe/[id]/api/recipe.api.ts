import axios from "axios";
import qs from "qs";
import { STRAPI_BASE_URL } from "/shared/config/api.config";
import { RecipeData } from "/shared/types/Recipes";

export const fetchRecipe = async (id: string) => {
  const query = qs.stringify({
    populate: ["images", "ingradients", "equipments", "directions"],
  });

  const response = await axios.get<{ data: RecipeData }>(
    `${STRAPI_BASE_URL}/recipes/${id}?${query}`,
  );

  return {
    recipe: response.data.data,
  };
};
