import { useState, useMemo, useCallback } from 'react';
import { Recipe, RecipeMatch, DietaryTag } from '../types';
import { getAllRecipes } from '../data/recipes';
import { INGREDIENTS } from '../data/ingredients';

export interface RecipeFilters {
  difficulty: Recipe['difficulty'][];
  maxCookTime: number;
  dietaryTags: DietaryTag[];
  cuisine: string[];
  minRating: number;
}

export function useRecipes() {
  const [recipes] = useState<Recipe[]>(getAllRecipes());
  const [filters, setFilters] = useState<RecipeFilters>({
    difficulty: ['Easy', 'Medium', 'Hard'],
    maxCookTime: 120,
    dietaryTags: [],
    cuisine: [],
    minRating: 0
  });

  const filteredRecipes = useMemo(() => {
    return recipes.filter(recipe => {
      // Filter by difficulty
      if (!filters.difficulty.includes(recipe.difficulty)) return false;
      
      // Filter by cooking time
      if (recipe.cookTime > filters.maxCookTime) return false;
      
      // Filter by dietary restrictions
      if (filters.dietaryTags.length > 0) {
        const hasAllTags = filters.dietaryTags.every(tag => 
          recipe.dietaryTags.includes(tag)
        );
        if (!hasAllTags) return false;
      }
      
      // Filter by cuisine
      if (filters.cuisine.length > 0 && !filters.cuisine.includes(recipe.cuisine)) {
        return false;
      }
      
      // Filter by minimum rating
      if ((recipe.rating || 0) < filters.minRating) return false;
      
      return true;
    });
  }, [recipes, filters]);

  const matchRecipesByIngredients = useCallback((availableIngredients: string[]): RecipeMatch[] => {
    const matches: RecipeMatch[] = [];

    recipes.forEach(recipe => {
      const recipeIngredientIds = recipe.ingredients.map(ing => ing.ingredientId);
      const matchingIngredients = recipeIngredientIds.filter(id => 
        availableIngredients.includes(id)
      );
      
      const missingIngredients = recipeIngredientIds.filter(id => 
        !availableIngredients.includes(id)
      );

      // Calculate match score (percentage of ingredients available)
      const matchScore = (matchingIngredients.length / recipeIngredientIds.length) * 100;

      // Find possible substitutions
      const substitutions = missingIngredients
        .map(missingId => {
          const ingredient = INGREDIENTS.find(ing => ing.id === missingId);
          if (!ingredient?.commonSubstitutes) return null;
          
          const availableSubstitute = ingredient.commonSubstitutes.find(sub =>
            availableIngredients.some(availId => 
              INGREDIENTS.find(ing => ing.id === availId)?.name.toLowerCase() === sub.toLowerCase()
            )
          );
          
          return availableSubstitute ? {
            original: ingredient.name,
            substitute: availableSubstitute
          } : null;
        })
        .filter(Boolean) as Array<{ original: string; substitute: string }>;

      // Only include recipes with at least 30% match or good substitutions
      if (matchScore >= 30 || substitutions.length > 0) {
        matches.push({
          recipe,
          matchScore,
          missingIngredients: missingIngredients.map(id => 
            INGREDIENTS.find(ing => ing.id === id)?.name || id
          ),
          substitutions
        });
      }
    });

    // Sort by match score (highest first)
    return matches.sort((a, b) => b.matchScore - a.matchScore);
  }, [recipes]);

  return {
    recipes: filteredRecipes,
    allRecipes: recipes,
    filters,
    setFilters,
    matchRecipesByIngredients
  };
}