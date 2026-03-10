import { useCallback, useState } from "react";
import type { RecipeData } from "types/Recipes";

import { getSavedRecipes, toggleRecipeStorage } from "../utils/savedRecipes";

export const useSavedRecipe = (recipe: RecipeData) => {
  const [isSaved, setIsSaved] = useState(() =>
    getSavedRecipes().some((r) => r.id === recipe.id),
  );

  const toggleSaved = useCallback(() => {
    const newState = toggleRecipeStorage(recipe);
    setIsSaved(newState);
  }, [recipe]);

  return {
    isSaved,
    toggleSaved,
  };
};
