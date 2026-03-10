import axios from "axios";
import { STRAPI_BASE_URL } from "config/api.config";
import qs from "qs";
import { RecipeDataMeta } from "types/Recipes";
import { type RecipesParams } from "types/Recipes";

export const fetchRecipes = async ({
  search = "",
  categories = [],
  page = 1,
  pageSize = 9,
}: RecipesParams = {}) => {
  const query = qs.stringify({
    populate: ["images", "ingradients"],
    pagination: { page, pageSize },
    filters: {
      ...(search ? { name: { $containsi: search } } : ""),
      ...(categories?.length ? { category: { id: { $in: categories } } } : []),
    },
  });

  const response = await axios.get<RecipeDataMeta>(
    `${STRAPI_BASE_URL}/recipes?${query}`,
  );

  return response.data;
};
