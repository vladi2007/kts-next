'use client';
import { useQuery } from '@tanstack/react-query';

import { fetchRecipe } from '../api/recipe.api';
export const useRecipeQuery = (id:string) => {
  return useQuery({
    queryKey: ['recipes', id],
    queryFn: () => fetchRecipe(id),
    staleTime: 5 * 60 * 1000,
    refetchOnMount: false,
    refetchOnWindowFocus: false,
    refetchOnReconnect: false,
    enabled:Boolean(id)
  });
};

