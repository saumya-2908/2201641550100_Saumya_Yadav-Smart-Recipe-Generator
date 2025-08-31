export interface Ingredient {
  id: string;
  name: string;
  category: string;
  commonSubstitutes?: string[];
}

export interface Recipe {
  id: string;
  title: string;
  description: string;
  image: string;
  ingredients: RecipeIngredient[];
  instructions: string[];
  cookTime: number;
  difficulty: 'Easy' | 'Medium' | 'Hard';
  servings: number;
  cuisine: string;
  dietaryTags: DietaryTag[];
  nutrition: NutritionInfo;
  rating?: number;
  ratingsCount?: number;
}

export interface RecipeIngredient {
  ingredientId: string;
  name: string;
  amount: string;
  unit: string;
  optional?: boolean;
}

export interface NutritionInfo {
  calories: number;
  protein: number;
  carbs: number;
  fat: number;
  fiber: number;
}

export type DietaryTag = 
  | 'vegetarian' 
  | 'vegan' 
  | 'gluten-free' 
  | 'dairy-free' 
  | 'keto' 
  | 'paleo' 
  | 'low-carb'
  | 'high-protein';

export interface UserPreferences {
  dietaryRestrictions: DietaryTag[];
  preferredCookTime: number;
  preferredDifficulty: Recipe['difficulty'][];
  favoriteRecipes: string[];
  ratedRecipes: Record<string, number>;
}

export interface RecipeMatch {
  recipe: Recipe;
  matchScore: number;
  missingIngredients: string[];
  substitutions: Array<{
    original: string;
    substitute: string;
  }>;
}