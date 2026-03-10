import Recipe from "./Recipe";
import { STRAPI_BASE_URL } from "config/api.config";
import qs from "qs";
import { RecipeData } from "types/Recipes";
export default async function Page({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const query = qs.stringify({
    populate: ["images", "ingradients", "equipments", "directions"],
  });
  const response = await fetch(`${STRAPI_BASE_URL}/recipes/${id}?${query}`, { next: { revalidate: false } });
  const products: { data: RecipeData } = await response.json();
  return <Recipe initData={products.data} />;
}
