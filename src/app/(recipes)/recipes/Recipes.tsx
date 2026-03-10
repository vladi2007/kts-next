"use client";
import { useDebounce } from "@uidotdev/usehooks";
import Card from "components/Card";
import Input from "components/Input";
import Loader from "components/Loader";
import MultiDropdown, { type Option } from "components/MultiDropdown";
import Text from "components/Text";
import useWindowWidth from "hooks/UseWindowWidth";
import { useMemo } from "react";
import { useRouter } from "next/navigation";
import { type RecipeData, type Ingredient } from "types/Recipes";
import Image from "next/image";
import { pageSize } from "./Recipes.config";
import styles from "./Recipes.module.scss";
import Pagination from "./components/Pagination";
import { useRecipesFilters } from "./hooks/useRecipesFilters";
import { Category } from "types/Recipes";
import { useCategoriesQuery, useRecipesQuery } from "./hooks/useRecipesQuery";
const Recipes = () => {
  const router = useRouter();
  const width = useWindowWidth();
  const navView = width < 480 ? "p-12" : width < 768 ? "p-14" : "p-20";

  const { data: categoriesData, isLoading: categoriesLoading } =
    useCategoriesQuery();

  const categoryOptions: Option[] = useMemo(
    () =>
      categoriesData?.map((c: Category) => ({
        value: c.title,
        key: String(c.id),
      })) || [],
    [categoriesData],
  );
  const {
    searchValue,
    page,
    selectedCategories,
    handleSearchChange,
    handleCategoriesChange,
    handlePageChange,
  } = useRecipesFilters(categoryOptions);
  const selectedCategoryIds = useMemo(
    () => selectedCategories.map((c) => c.key),
    [selectedCategories],
  );
  const searchParams = useDebounce(searchValue, 1000);

  const queryParams = useMemo(
    () => ({
      search: searchParams || "",
      page: page || 1,
      categories: selectedCategoryIds || [],
      pageSize,
    }),
    [searchParams, page, selectedCategoryIds],
  );
  const { data, isLoading: recipesLoading } = useRecipesQuery(queryParams);
  return (
    <div className={styles.recipes}>
      <Image
        style={{ maxWidth: "100%", height: "auto" }}
        width={0}
        height={0}
        src="/recipes_image.svg"
        className={styles.recipes__image}
        alt="Recipes"
      />

      <div className={styles.recipes__body}>
        <Text view={navView} weight="normal" className={styles.recipes__header}>
          Find the perfect food and drink ideas for every occasion, from
          weeknight dinners to holiday feasts.
        </Text>

        <div className={styles.recipes__finder}>
          <Input
            value={searchValue}
            onChange={handleSearchChange}
            placeholder="Enter dishes"
            className={styles.recipes__finder_input}
          />
        </div>
        {!categoriesLoading ? (
          <MultiDropdown
            className={styles.recipes__categories}
            options={categoryOptions}
            value={selectedCategories}
            onChange={handleCategoriesChange}
            getTitle={(val: Option[]) =>
              val.length > 0 ? val.map((v) => v.value).join(", ") : "Categories"
            }
          />
        ) : (
          <div className={styles.recipes__categories}>
            <Loader size="m" color="accent" />
          </div>
        )}
        {!recipesLoading && data ? (
          <>
            <div className={styles.recipes__cards}>
              {data.data.map((r: RecipeData) => {
                const ingredients = r.ingradients
                  .map((i: Ingredient) => `${i.unit} ${i.name}`)
                  .join(" + ");

                return (
                  <Card
                    onClick={() => router.push(`/recipe/${r.documentId}`)}
                    className={styles.recipes_cards_card}
                    key={r.id}
                    image={r.images[0]}
                    title={r.name}
                    subtitle={` ${r.totalTime} min`}
                    contentSlot={`${ingredients} `}
                    callories={r.calories + " kcal"}
                    recipe={r}
                  />
                );
              })}
            </div>

            <Pagination
              currentPage={page}
              pageCount={data?.meta?.pagination.pageCount}
              onPageChange={handlePageChange}
            />
          </>
        ) : (
          <div className={styles.recipes__cards}>
            <Loader size="l" color="accent" />
          </div>
        )}
      </div>
    </div>
  );
};

export default Recipes;
