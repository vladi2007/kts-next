"use client";
import Loader from "components/Loader";
import Text from "components/Text";
import useWindowWidth from "hooks/UseWindowWidth";
import {
  type Ingredient,
  type Equipment,
  type Direction,
} from "types/Recipes";
import Image from "next/image";
import styles from "./Recipe.module.scss";
import equip from "/public/equip_icon.svg";
import ingradient from "/public/ingradient_icon.svg";
import stuffIcon from "/public/stuff_icon.svg";
import { useRouter, useParams } from "next/navigation";
import { useRecipeQuery } from "./hooks/useRecipeQuery";
const Recipe = () => {
  const router = useRouter();
  const id = useParams().id;

  const width = useWindowWidth();
  const navView = width < 480 ? "p-16" : width < 1024 ? "p-20" : "title";

  const { data, isLoading: recipeLoading } = useRecipeQuery(String(id));
  return (
    <>
      {!recipeLoading && data  ? (
        <div className={styles.recipe}>
          <Image alt='fon'
          width={450}
          height={450}
            className={styles.recipe__fonImage}
            src="/recipe_fon_image.svg"
          />
          <div
            className={styles.recipe__header}
            onClick={() => router.push("/recipes")}
          >
            <Image alt='go_back'
            width={32}
          height={32}
              src="/recipe_back_image.svg"
              className={styles.recipe__header_img}
            />
            <Text weight="bold" view={navView}>
              {data.recipe.name}
            </Text>
          </div>
          <div className={styles.recipe__body}>
            <div className={styles.recipe__desc}>
                <Image
                  className={styles.recipe__desc_image}
                  src={data.recipe.images[0].formats.small.url ||''}
                  alt="recipe"
                  width={400}
                  height={300}
                />
              <div className={styles.recipe__desc_stats}>
                <div className={styles.recipe__desc_stat}>
                  <Text view="p-16">Preparation</Text>
                  <Text view="p-16" color="accent">
                    {data.recipe.preparationTime} minutes
                  </Text>
                </div>
                <div className={styles.recipe__desc_stat}>
                  <Text view="p-16">Cooking</Text>
                  <Text view="p-16" color="accent">
                    {data.recipe.cookingTime} minutes
                  </Text>
                </div>
                <div className={styles.recipe__desc_stat}>
                  <Text view="p-16">Total</Text>
                  <Text view="p-16" color="accent">
                    {data.recipe.totalTime} minutes
                  </Text>
                </div>
                <div className={styles.recipe__desc_stat}>
                  <Text view="p-16">Likes</Text>
                  <Text view="p-16" color="accent">
                    {data.recipe.likes}
                  </Text>
                </div>
                <div className={styles.recipe__desc_stat}>
                  <Text view="p-16">Servings</Text>
                  <Text view="p-16" color="accent">
                    {data.recipe.servings} servings
                  </Text>
                </div>
                <div className={styles.recipe__desc_stat}>
                  <Text view="p-16">Ratings</Text>
                  <Text view="p-16" color="accent">
                    {data.recipe.rating}
                  </Text>
                </div>
              </div>
            </div>
            <Text tag="div" view="p-16" className={styles.recipe__summary}>
              <span
                dangerouslySetInnerHTML={{ __html: data?.recipe.summary || "" }}
              />
            </Text>
            <div className={styles.recipe__stuff}>
              <div className={styles.recipe__ingredients}>
                <Text weight="medium" view="p-20">
                  Ingredients
                </Text>
                <div>
                  {data?.recipe.ingradients?.map((ingredient: Ingredient) => (
                    <div key={ingredient.id}>
                      <Image alt ='ingradient_logo' src={ingradient} />
                      <Text>
                        {" "}
                        {ingredient.amount} {ingredient.unit} {ingredient.name}
                      </Text>
                    </div>
                  ))}
                </div>
              </div>
              <div className={styles.recipe__divider}>
                <Image src={stuffIcon} alt="divider" />
              </div>
              <div className={styles.recipe__equipment}>
                <Text weight="medium" view="p-20">
                  Equipment
                </Text>
                <div>
                  {data.recipe.equipments.map((equipment: Equipment) => (
                    <div key={equipment.id}>
                      {" "}
                      <Image alt='equip_logo' src={equip} />
                      <Text>{equipment.name}</Text>
                    </div>
                  ))}
                </div>
              </div>
            </div>
            <div className={styles.recipe__directions}>
              <Text view="p-20" weight="medium">
                Directions
              </Text>
              {data.recipe.directions.map((step: Direction, index: number) => (
                <div key={step.id} className={styles.recipe__steps}>
                  <Text view="p-16" weight="medium">
                    Step {index + 1}
                  </Text>
                  <Text view="p-14">{step.description}</Text>
                </div>
              ))}
            </div>
          </div>
        </div>
      ) : (
        <div className={styles.recipe__loader}>
          <Loader size="xxl" color="accent" />
        </div>
      )}
    </>
  );
};

export default Recipe;
