import React from 'react';
import { Filter, X, Star } from 'lucide-react';
import { RecipeFilters } from '../hooks/useRecipes';
import { DietaryTag } from '../types';

interface FilterPanelProps {
  filters: RecipeFilters;
  onFiltersChange: (filters: RecipeFilters) => void;
  isOpen: boolean;
  onToggle: () => void;
}

export function FilterPanel({ filters, onFiltersChange, isOpen, onToggle }: FilterPanelProps) {
  const dietaryOptions: DietaryTag[] = [
    'vegetarian', 'vegan', 'gluten-free', 'dairy-free', 'keto', 'paleo', 'low-carb', 'high-protein'
  ];

  const cuisineOptions = [
    'American', 'Italian', 'Asian', 'Mexican', 'Mediterranean', 'Indian', 'Thai', 'Greek', 'French', 'Healthy'
  ];

  const toggleDietaryTag = (tag: DietaryTag) => {
    const newTags = filters.dietaryTags.includes(tag)
      ? filters.dietaryTags.filter(t => t !== tag)
      : [...filters.dietaryTags, tag];
    
    onFiltersChange({ ...filters, dietaryTags: newTags });
  };

  const toggleCuisine = (cuisine: string) => {
    const newCuisines = filters.cuisine.includes(cuisine)
      ? filters.cuisine.filter(c => c !== cuisine)
      : [...filters.cuisine, cuisine];
    
    onFiltersChange({ ...filters, cuisine: newCuisines });
  };

  const toggleDifficulty = (difficulty: 'Easy' | 'Medium' | 'Hard') => {
    const newDifficulties = filters.difficulty.includes(difficulty)
      ? filters.difficulty.filter(d => d !== difficulty)
      : [...filters.difficulty, difficulty];
    
    onFiltersChange({ ...filters, difficulty: newDifficulties });
  };

  if (!isOpen) {
    return (
      <button
        onClick={onToggle}
        className="fixed top-20 right-4 p-3 bg-emerald-500 text-white rounded-full shadow-lg hover:bg-emerald-600 transition-colors z-40"
      >
        <Filter className="w-5 h-5" />
      </button>
    );
  }

  return (
    <div className="fixed inset-0 bg-black/50 z-50 lg:relative lg:bg-transparent">
      <div className="fixed right-0 top-0 h-full w-80 bg-white shadow-lg overflow-y-auto lg:static lg:w-full lg:shadow-none lg:border lg:border-gray-200 lg:rounded-xl">
        <div className="p-4 border-b border-gray-200 flex items-center justify-between">
          <h3 className="text-lg font-semibold text-gray-900">Filters</h3>
          <button
            onClick={onToggle}
            className="p-1 hover:bg-gray-100 rounded-lg transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="p-4 space-y-6">
          {/* Dietary Restrictions */}
          <div>
            <h4 className="font-medium text-gray-900 mb-3">Dietary Preferences</h4>
            <div className="flex flex-wrap gap-2">
              {dietaryOptions.map(tag => (
                <button
                  key={tag}
                  onClick={() => toggleDietaryTag(tag)}
                  className={`px-3 py-1 rounded-full text-sm transition-colors ${
                    filters.dietaryTags.includes(tag)
                      ? 'bg-emerald-500 text-white'
                      : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                  }`}
                >
                  {tag}
                </button>
              ))}
            </div>
          </div>

          {/* Difficulty */}
          <div>
            <h4 className="font-medium text-gray-900 mb-3">Difficulty</h4>
            <div className="flex flex-wrap gap-2">
              {(['Easy', 'Medium', 'Hard'] as const).map(difficulty => (
                <button
                  key={difficulty}
                  onClick={() => toggleDifficulty(difficulty)}
                  className={`px-3 py-1 rounded-full text-sm transition-colors ${
                    filters.difficulty.includes(difficulty)
                      ? 'bg-emerald-500 text-white'
                      : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                  }`}
                >
                  {difficulty}
                </button>
              ))}
            </div>
          </div>

          {/* Cooking Time */}
          <div>
            <h4 className="font-medium text-gray-900 mb-3">Max Cooking Time</h4>
            <input
              type="range"
              min="15"
              max="120"
              value={filters.maxCookTime}
              onChange={(e) => onFiltersChange({ ...filters, maxCookTime: parseInt(e.target.value) })}
              className="w-full"
            />
            <div className="flex justify-between text-sm text-gray-500 mt-1">
              <span>15 min</span>
              <span className="font-medium">{filters.maxCookTime} min</span>
              <span>2 hours</span>
            </div>
          </div>

          {/* Cuisine */}
          <div>
            <h4 className="font-medium text-gray-900 mb-3">Cuisine</h4>
            <div className="flex flex-wrap gap-2">
              {cuisineOptions.map(cuisine => (
                <button
                  key={cuisine}
                  onClick={() => toggleCuisine(cuisine)}
                  className={`px-3 py-1 rounded-full text-sm transition-colors ${
                    filters.cuisine.includes(cuisine)
                      ? 'bg-emerald-500 text-white'
                      : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                  }`}
                >
                  {cuisine}
                </button>
              ))}
            </div>
          </div>

          {/* Minimum Rating */}
          <div>
            <h4 className="font-medium text-gray-900 mb-3">Minimum Rating</h4>
            <div className="flex space-x-2">
              {[0, 1, 2, 3, 4].map(rating => (
                <button
                  key={rating}
                  onClick={() => onFiltersChange({ ...filters, minRating: rating })}
                  className={`flex items-center space-x-1 px-3 py-2 rounded-lg text-sm transition-colors ${
                    filters.minRating === rating
                      ? 'bg-emerald-500 text-white'
                      : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                  }`}
                >
                  <Star className="w-4 h-4 fill-current" />
                  <span>{rating}+</span>
                </button>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}