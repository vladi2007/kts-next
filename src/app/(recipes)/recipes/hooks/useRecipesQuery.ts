"use client";
import { useQuery } from "@tanstack/react-query";
import { STRAPI_BASE_URL } from "config/api.config";
import { type RecipesParams } from "types/Recipes";
import type { Category } from "types/Recipes";

import { fetchRecipes } from "../api/recipes.api";
export const useRecipesQuery = (params: RecipesParams) => {
  return useQuery({
    queryKey: ["recipes", JSON.stringify(params)],
    queryFn: () => fetchRecipes(params),
  });
};

export const useCategoriesQuery = () => {
  return useQuery({
    queryKey: ["categories"],
    queryFn: async () => {
      const response = await fetch(
        `${STRAPI_BASE_URL}/meal-categories?populate=*`,
      );
      const res: { data: Category[] } = await response.json();
      return res.data;
    },
  });
};
