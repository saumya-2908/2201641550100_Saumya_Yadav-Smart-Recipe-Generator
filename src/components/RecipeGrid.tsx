import React, { useState } from 'react';
import { RecipeCard } from './RecipeCard';
import { RecipeDetail } from './RecipeDetail';
import { Recipe, RecipeMatch } from '../types';

interface RecipeGridProps {
  recipes: Recipe[];
  matches?: RecipeMatch[];
  favoriteRecipes: string[];
  ratedRecipes: Record<string, number>;
  onToggleFavorite: (recipeId: string) => void;
  onRateRecipe: (recipeId: string, rating: number) => void;
}

export function RecipeGrid({ 
  recipes, 
  matches, 
  favoriteRecipes, 
  ratedRecipes, 
  onToggleFavorite, 
  onRateRecipe 
}: RecipeGridProps) {
  const [selectedRecipe, setSelectedRecipe] = useState<Recipe | null>(null);

  const displayRecipes = matches ? matches.map(match => match.recipe) : recipes;

  const getMatchData = (recipeId: string) => {
    return matches?.find(match => match.recipe.id === recipeId);
  };

  if (displayRecipes.length === 0) {
    return (
      <div className="text-center py-12">
        <div className="text-gray-400 mb-4">
          <svg className="w-16 h-16 mx-auto" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
          </svg>
        </div>
        <h3 className="text-lg font-medium text-gray-900 mb-2">No recipes found</h3>
        <p className="text-gray-600">Try adjusting your filters or adding more ingredients</p>
      </div>
    );
  }

  return (
    <>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {displayRecipes.map(recipe => {
          const matchData = getMatchData(recipe.id);
          return (
            <RecipeCard
              key={recipe.id}
              recipe={recipe}
              matchScore={matchData?.matchScore}
              missingIngredients={matchData?.missingIngredients}
              isFavorite={favoriteRecipes.includes(recipe.id)}
              userRating={ratedRecipes[recipe.id] || 0}
              onToggleFavorite={() => onToggleFavorite(recipe.id)}
              onRate={(rating) => onRateRecipe(recipe.id, rating)}
              onClick={() => setSelectedRecipe(recipe)}
            />
          );
        })}
      </div>

      {selectedRecipe && (
        <RecipeDetail
          recipe={selectedRecipe}
          isFavorite={favoriteRecipes.includes(selectedRecipe.id)}
          userRating={ratedRecipes[selectedRecipe.id] || 0}
          onClose={() => setSelectedRecipe(null)}
          onToggleFavorite={() => onToggleFavorite(selectedRecipe.id)}
          onRate={(rating) => onRateRecipe(selectedRecipe.id, rating)}
        />
      )}
    </>
  );
}