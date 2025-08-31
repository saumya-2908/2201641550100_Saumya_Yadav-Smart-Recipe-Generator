import React from 'react';
import { Clock, Users, Star, Heart, ChefHat } from 'lucide-react';
import { Recipe } from '../types';

interface RecipeCardProps {
  recipe: Recipe;
  matchScore?: number;
  missingIngredients?: string[];
  isFavorite?: boolean;
  userRating?: number;
  onToggleFavorite?: () => void;
  onRate?: (rating: number) => void;
  onClick?: () => void;
}

export function RecipeCard({ 
  recipe, 
  matchScore, 
  missingIngredients = [], 
  isFavorite = false,
  userRating = 0,
  onToggleFavorite,
  onRate,
  onClick 
}: RecipeCardProps) {
  const getDifficultyColor = (difficulty: string) => {
    switch (difficulty) {
      case 'Easy': return 'bg-green-100 text-green-800';
      case 'Medium': return 'bg-yellow-100 text-yellow-800';
      case 'Hard': return 'bg-red-100 text-red-800';
      default: return 'bg-gray-100 text-gray-800';
    }
  };

  return (
    <div className="bg-white rounded-xl shadow-sm border border-gray-200 overflow-hidden hover:shadow-md transition-shadow duration-200">
      <div className="relative">
        <img
          src={recipe.image}
          alt={recipe.title}
          className="w-full h-48 object-cover"
        />
        {matchScore !== undefined && (
          <div className="absolute top-3 left-3">
            <span className="px-2 py-1 bg-emerald-500 text-white text-xs font-medium rounded-full">
              {Math.round(matchScore)}% match
            </span>
          </div>
        )}
        {onToggleFavorite && (
          <button
            onClick={(e) => {
              e.stopPropagation();
              onToggleFavorite();
            }}
            className="absolute top-3 right-3 p-2 rounded-full bg-white/90 hover:bg-white transition-colors"
          >
            <Heart className={`w-5 h-5 ${isFavorite ? 'fill-red-500 text-red-500' : 'text-gray-400'}`} />
          </button>
        )}
      </div>

      <div className="p-5">
        <div className="flex items-start justify-between mb-3">
          <h3 
            className="text-lg font-semibold text-gray-900 cursor-pointer hover:text-emerald-600 transition-colors"
            onClick={onClick}
          >
            {recipe.title}
          </h3>
          <span className={`px-2 py-1 rounded-full text-xs font-medium ${getDifficultyColor(recipe.difficulty)}`}>
            {recipe.difficulty}
          </span>
        </div>

        <p className="text-gray-600 text-sm mb-4 line-clamp-2">{recipe.description}</p>

        <div className="flex items-center justify-between text-sm text-gray-500 mb-4">
          <div className="flex items-center space-x-4">
            <div className="flex items-center space-x-1">
              <Clock className="w-4 h-4" />
              <span>{recipe.cookTime}min</span>
            </div>
            <div className="flex items-center space-x-1">
              <Users className="w-4 h-4" />
              <span>{recipe.servings}</span>
            </div>
            <div className="flex items-center space-x-1">
              <ChefHat className="w-4 h-4" />
              <span>{recipe.cuisine}</span>
            </div>
          </div>
          
          <div className="flex items-center space-x-1">
            <Star className="w-4 h-4 fill-yellow-400 text-yellow-400" />
            <span className="font-medium">{recipe.rating?.toFixed(1) || 'N/A'}</span>
            <span className="text-gray-400">({recipe.ratingsCount})</span>
          </div>
        </div>

        {missingIngredients.length > 0 && (
          <div className="mb-4 p-3 bg-amber-50 border border-amber-200 rounded-lg">
            <p className="text-xs font-medium text-amber-800 mb-1">Missing ingredients:</p>
            <p className="text-xs text-amber-700">{missingIngredients.slice(0, 3).join(', ')}</p>
          </div>
        )}

        <div className="flex flex-wrap gap-1 mb-4">
          {recipe.dietaryTags.slice(0, 3).map(tag => (
            <span
              key={tag}
              className="px-2 py-1 bg-gray-100 text-gray-700 text-xs rounded-full"
            >
              {tag}
            </span>
          ))}
        </div>

        <div className="border-t pt-4">
          <div className="grid grid-cols-4 gap-2 text-xs">
            <div className="text-center">
              <div className="font-medium text-gray-900">{recipe.nutrition.calories}</div>
              <div className="text-gray-500">cal</div>
            </div>
            <div className="text-center">
              <div className="font-medium text-gray-900">{recipe.nutrition.protein}g</div>
              <div className="text-gray-500">protein</div>
            </div>
            <div className="text-center">
              <div className="font-medium text-gray-900">{recipe.nutrition.carbs}g</div>
              <div className="text-gray-500">carbs</div>
            </div>
            <div className="text-center">
              <div className="font-medium text-gray-900">{recipe.nutrition.fat}g</div>
              <div className="text-gray-500">fat</div>
            </div>
          </div>
        </div>

        {onRate && (
          <div className="flex items-center justify-between mt-4 pt-4 border-t">
            <span className="text-sm text-gray-600">Rate this recipe:</span>
            <div className="flex space-x-1">
              {[1, 2, 3, 4, 5].map(rating => (
                <button
                  key={rating}
                  onClick={(e) => {
                    e.stopPropagation();
                    onRate(rating);
                  }}
                  className="p-1 hover:scale-110 transition-transform"
                >
                  <Star 
                    className={`w-4 h-4 ${
                      rating <= userRating 
                        ? 'fill-yellow-400 text-yellow-400' 
                        : 'text-gray-300'
                    }`} 
                  />
                </button>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}