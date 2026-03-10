export type ImageFormat = {
  url: string;
  width?: number;
  height?: number;
};

export type MainImage = ImageFormat & {
  formats: {
    small: ImageFormat;
    medium?: ImageFormat;
    large?: ImageFormat;
    thumbnail?: ImageFormat;
  };
};

export type Ingredient = {
  id: number;
  name: string;
  amount: number;
  unit: string;
};

export type Equipment = {
  id: number;
  name: string;
};

export type Direction = {
  id: number;
  description: string;
};
export type RecipeData = {
  id: number;
  documentId: string;
  name: string;
  summary: string;
  totalTime: number;
  preparationTime: number;
  cookingTime: number;
  servings: number;
  rating: number;
  likes: number;
  calories: number;
  images: MainImage[];
  ingradients: Ingredient[];
  equipments: Equipment[];
  directions: Direction[];
  category: Category;
};
export type RecipeDataMeta = 
  {
data: RecipeData[]
  meta: RecipeMeta
};
export type RecipeMeta={
  pagination: {
      page: number;
      pageSize: number;
      pageCount: number;
      total: number;
    };
}
export type Category = {
  id: number;
  documentId: string;
  title: string;
  image?: MainImage;
};
export interface RecipesParams {
  search?: string;
  categories?: string[];
  page?: number;
  pageSize?: number;
}
