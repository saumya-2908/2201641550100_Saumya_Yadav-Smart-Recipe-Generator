import React, { useState, useRef, useMemo } from 'react';
import { Camera, Plus, X, Search } from 'lucide-react';
import { searchIngredients } from '../data/ingredients';
import { Ingredient } from '../types';

interface IngredientInputProps {
  selectedIngredients: string[];
  onIngredientsChange: (ingredients: string[]) => void;
}

export function IngredientInput({ selectedIngredients, onIngredientsChange }: IngredientInputProps) {
  const [searchQuery, setSearchQuery] = useState('');
  const [showSuggestions, setShowSuggestions] = useState(false);
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const suggestions = useMemo(() => searchIngredients(searchQuery), [searchQuery]);
  const selectedIngredientNames = useMemo(() => 
    selectedIngredients.map(id => 
      suggestions.find(ing => ing.id === id)?.name || id
    ), [selectedIngredients, suggestions]
  );

  const handleAddIngredient = (ingredient: Ingredient) => {
    if (!selectedIngredients.includes(ingredient.id)) {
      onIngredientsChange([...selectedIngredients, ingredient.id]);
    }
    setSearchQuery('');
    setShowSuggestions(false);
  };

  const handleRemoveIngredient = (ingredientId: string) => {
    onIngredientsChange(selectedIngredients.filter(id => id !== ingredientId));
  };

  const handlePhotoUpload = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (!file) return;

    setIsAnalyzing(true);
    
    // Simulate AI ingredient recognition
    setTimeout(() => {
      const mockRecognizedIngredients = [
        'tomatoes',
        'onion',
        'garlic',
        'bell-peppers',
        'olive-oil'
      ];
      
      const newIngredients = [...selectedIngredients];
      mockRecognizedIngredients.forEach(id => {
        if (!newIngredients.includes(id)) {
          newIngredients.push(id);
        }
      });
      
      onIngredientsChange(newIngredients);
      setIsAnalyzing(false);
      
      // Reset file input
      if (fileInputRef.current) {
        fileInputRef.current.value = '';
      }
    }, 2000);
  };

  return (
    <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
      <div className="flex items-center justify-between mb-4">
        <h2 className="text-lg font-semibold text-gray-900">Available Ingredients</h2>
        <div className="flex space-x-2">
          <input
            ref={fileInputRef}
            type="file"
            accept="image/*"
            onChange={handlePhotoUpload}
            className="hidden"
          />
          <button
            onClick={() => fileInputRef.current?.click()}
            disabled={isAnalyzing}
            className="flex items-center space-x-2 px-3 py-2 bg-emerald-500 text-white rounded-lg hover:bg-emerald-600 transition-colors disabled:opacity-50"
          >
            <Camera className="w-4 h-4" />
            <span>{isAnalyzing ? 'Analyzing...' : 'Scan Photo'}</span>
          </button>
        </div>
      </div>

      {isAnalyzing && (
        <div className="mb-4 p-3 bg-blue-50 border border-blue-200 rounded-lg">
          <div className="flex items-center space-x-2">
            <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-blue-600"></div>
            <span className="text-sm text-blue-700">Analyzing ingredients in your photo...</span>
          </div>
        </div>
      )}

      <div className="relative mb-4">
        <div className="relative">
          <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
          <input
            type="text"
            placeholder="Search ingredients..."
            value={searchQuery}
            onChange={(e) => {
              setSearchQuery(e.target.value);
              setShowSuggestions(true);
            }}
            onFocus={() => setShowSuggestions(true)}
            className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-emerald-500 focus:border-transparent"
          />
        </div>
        
        {showSuggestions && searchQuery && (
          <div className="absolute top-full left-0 right-0 mt-1 bg-white border border-gray-200 rounded-lg shadow-lg max-h-60 overflow-y-auto z-10">
            {suggestions.slice(0, 8).map(ingredient => (
              <button
                key={ingredient.id}
                onClick={() => handleAddIngredient(ingredient)}
                className="w-full px-4 py-3 text-left hover:bg-gray-50 flex items-center justify-between group"
              >
                <div>
                  <span className="font-medium text-gray-900">{ingredient.name}</span>
                  <span className="text-sm text-gray-500 ml-2">({ingredient.category})</span>
                </div>
                <Plus className="w-4 h-4 text-gray-400 group-hover:text-emerald-500" />
              </button>
            ))}
          </div>
        )}
      </div>

      {selectedIngredients.length > 0 && (
        <div>
          <h3 className="text-sm font-medium text-gray-700 mb-3">Selected Ingredients</h3>
          <div className="flex flex-wrap gap-2">
            {selectedIngredientNames.map((name, index) => (
              <span
                key={selectedIngredients[index]}
                className="inline-flex items-center px-3 py-1 rounded-full text-sm bg-emerald-100 text-emerald-800"
              >
                {name}
                <button
                  onClick={() => handleRemoveIngredient(selectedIngredients[index])}
                  className="ml-2 hover:text-emerald-600"
                >
                  <X className="w-3 h-3" />
                </button>
              </span>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}