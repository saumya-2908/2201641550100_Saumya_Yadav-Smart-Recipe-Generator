import { useLocalStorage } from './useLocalStorage';
import { UserPreferences, DietaryTag } from '../types';

const defaultPreferences: UserPreferences = {
  dietaryRestrictions: [],
  preferredCookTime: 60,
  preferredDifficulty: ['Easy', 'Medium', 'Hard'],
  favoriteRecipes: [],
  ratedRecipes: {}
};

export function useUserPreferences() {
  const [preferences, setPreferences] = useLocalStorage<UserPreferences>(
    'recipe-app-preferences',
    defaultPreferences
  );

  const updateDietaryRestrictions = (restrictions: DietaryTag[]) => {
    setPreferences(prev => ({
      ...prev,
      dietaryRestrictions: restrictions
    }));
  };

  const toggleFavoriteRecipe = (recipeId: string) => {
    setPreferences(prev => ({
      ...prev,
      favoriteRecipes: prev.favoriteRecipes.includes(recipeId)
        ? prev.favoriteRecipes.filter(id => id !== recipeId)
        : [...prev.favoriteRecipes, recipeId]
    }));
  };

  const rateRecipe = (recipeId: string, rating: number) => {
    setPreferences(prev => ({
      ...prev,
      ratedRecipes: {
        ...prev.ratedRecipes,
        [recipeId]: rating
      }
    }));
  };

  const isFavorite = (recipeId: string) => {
    return preferences.favoriteRecipes.includes(recipeId);
  };

  const getUserRating = (recipeId: string) => {
    return preferences.ratedRecipes[recipeId] || 0;
  };

  return {
    preferences,
    updateDietaryRestrictions,
    toggleFavoriteRecipe,
    rateRecipe,
    isFavorite,
    getUserRating,
    setPreferences
  };
}