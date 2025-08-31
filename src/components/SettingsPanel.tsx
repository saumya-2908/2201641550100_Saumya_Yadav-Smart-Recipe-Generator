import React from 'react';
import { UserPreferences, DietaryTag } from '../types';

interface SettingsPanelProps {
  preferences: UserPreferences;
  onUpdatePreferences: (preferences: UserPreferences) => void;
}

export function SettingsPanel({ preferences, onUpdatePreferences }: SettingsPanelProps) {
  const dietaryOptions: DietaryTag[] = [
    'vegetarian', 'vegan', 'gluten-free', 'dairy-free', 'keto', 'paleo', 'low-carb', 'high-protein'
  ];

  const toggleDietaryRestriction = (restriction: DietaryTag) => {
    const newRestrictions = preferences.dietaryRestrictions.includes(restriction)
      ? preferences.dietaryRestrictions.filter(r => r !== restriction)
      : [...preferences.dietaryRestrictions, restriction];
    
    onUpdatePreferences({
      ...preferences,
      dietaryRestrictions: newRestrictions
    });
  };

  const toggleDifficulty = (difficulty: 'Easy' | 'Medium' | 'Hard') => {
    const newDifficulties = preferences.preferredDifficulty.includes(difficulty)
      ? preferences.preferredDifficulty.filter(d => d !== difficulty)
      : [...preferences.preferredDifficulty, difficulty];
    
    onUpdatePreferences({
      ...preferences,
      preferredDifficulty: newDifficulties
    });
  };

  return (
    <div className="max-w-2xl mx-auto">
      <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6 mb-6">
        <h2 className="text-xl font-bold text-gray-900 mb-6">User Preferences</h2>
        
        <div className="space-y-6">
          {/* Dietary Restrictions */}
          <div>
            <h3 className="text-lg font-semibold text-gray-900 mb-3">Dietary Restrictions</h3>
            <div className="flex flex-wrap gap-2">
              {dietaryOptions.map(restriction => (
                <button
                  key={restriction}
                  onClick={() => toggleDietaryRestriction(restriction)}
                  className={`px-4 py-2 rounded-lg text-sm font-medium transition-colors ${
                    preferences.dietaryRestrictions.includes(restriction)
                      ? 'bg-emerald-500 text-white'
                      : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                  }`}
                >
                  {restriction}
                </button>
              ))}
            </div>
          </div>

          {/* Preferred Cooking Time */}
          <div>
            <h3 className="text-lg font-semibold text-gray-900 mb-3">
              Preferred Cooking Time: {preferences.preferredCookTime} minutes
            </h3>
            <input
              type="range"
              min="15"
              max="120"
              value={preferences.preferredCookTime}
              onChange={(e) => onUpdatePreferences({
                ...preferences,
                preferredCookTime: parseInt(e.target.value)
              })}
              className="w-full h-2 bg-gray-200 rounded-lg appearance-none cursor-pointer"
            />
            <div className="flex justify-between text-sm text-gray-500 mt-1">
              <span>15 min</span>
              <span>2 hours</span>
            </div>
          </div>

          {/* Preferred Difficulty */}
          <div>
            <h3 className="text-lg font-semibold text-gray-900 mb-3">Preferred Difficulty Levels</h3>
            <div className="flex space-x-2">
              {(['Easy', 'Medium', 'Hard'] as const).map(difficulty => (
                <button
                  key={difficulty}
                  onClick={() => toggleDifficulty(difficulty)}
                  className={`flex-1 px-4 py-3 rounded-lg text-sm font-medium transition-colors ${
                    preferences.preferredDifficulty.includes(difficulty)
                      ? 'bg-emerald-500 text-white'
                      : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                  }`}
                >
                  {difficulty}
                </button>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Statistics */}
      <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
        <h3 className="text-lg font-semibold text-gray-900 mb-4">Your Statistics</h3>
        <div className="grid grid-cols-2 gap-4">
          <div className="text-center p-4 bg-emerald-50 rounded-lg">
            <div className="text-2xl font-bold text-emerald-600">
              {preferences.favoriteRecipes.length}
            </div>
            <div className="text-sm text-gray-600">Favorite Recipes</div>
          </div>
          <div className="text-center p-4 bg-amber-50 rounded-lg">
            <div className="text-2xl font-bold text-amber-600">
              {Object.keys(preferences.ratedRecipes).length}
            </div>
            <div className="text-sm text-gray-600">Recipes Rated</div>
          </div>
        </div>
      </div>
    </div>
  );
}