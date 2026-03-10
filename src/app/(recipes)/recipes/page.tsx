import { Suspense } from "react";
import Recipes from "./Recipes";
import {
  dehydrate,
  HydrationBoundary,
  QueryClient,
} from "@tanstack/react-query";
import { STRAPI_BASE_URL } from "config/api.config";
import { Category, RecipeDataMeta } from "types/Recipes";
import qs from "qs";

export default async function Page() {
  const queryClient = new QueryClient({
    defaultOptions: {
      queries: {
        // Опции для SSR: staleTime предотвращает немедленный refetch на клиенте
        staleTime: 60 * 1000, // 1 минута свежести
        gcTime: 10 * 60 * 1000, // Время жизни кэша
      },
    },
  });
  const initialParams = { search: "", page: 1, categories: [], pageSize: 9 };
  const [recipes, categories] = await Promise.all([
    (async () => {
      const { search, categories, page, pageSize } = initialParams;
      const query = qs.stringify({
        populate: ["images", "ingradients"],
        pagination: { page, pageSize },
        filters: {
          ...(search ? { name: { $containsi: search } } : {}),
          ...(categories.length
            ? { category: { id: { $in: categories } } }
            : {}),
        },
      });

      const response = await fetch(`${STRAPI_BASE_URL}/recipes?${query}`);
      const data: RecipeDataMeta = await response.json();
      return data;
    })(),
    (async () => {
      const response = await fetch(
        `${STRAPI_BASE_URL}/meal-categories?populate=*`,
      );
      const res: { data: Category[] } = await response.json();
      return res.data;
    })(),
  ]);

  queryClient.setQueryData(["recipes", JSON.stringify(initialParams)], recipes);
  queryClient.setQueryData(["categories"], categories);

  return (
    <Suspense fallback={<div>Loading...</div>}>
      <HydrationBoundary state={dehydrate(queryClient)}>
        <Recipes />
      </HydrationBoundary>
    </Suspense>
  );
}
