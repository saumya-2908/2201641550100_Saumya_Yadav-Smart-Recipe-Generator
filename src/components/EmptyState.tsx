import React from 'react';
import { Search, Camera } from 'lucide-react';

interface EmptyStateProps {
  type: 'no-ingredients' | 'no-favorites' | 'no-matches';
  onAddIngredients?: () => void;
}

export function EmptyState({ type, onAddIngredients }: EmptyStateProps) {
  const getContent = () => {
    switch (type) {
      case 'no-ingredients':
        return {
          icon: <Search className="w-16 h-16 text-gray-400" />,
          title: 'Start by adding ingredients',
          description: 'Add ingredients you have available to get personalized recipe suggestions',
          action: onAddIngredients && (
            <button
              onClick={onAddIngredients}
              className="flex items-center space-x-2 px-4 py-2 bg-emerald-500 text-white rounded-lg hover:bg-emerald-600 transition-colors"
            >
              <Camera className="w-4 h-4" />
              <span>Scan Photo or Search</span>
            </button>
          )
        };
      case 'no-favorites':
        return {
          icon: <div className="w-16 h-16 text-gray-400">❤️</div>,
          title: 'No favorite recipes yet',
          description: 'Heart recipes you love to save them here for quick access',
          action: null
        };
      case 'no-matches':
        return {
          icon: <Search className="w-16 h-16 text-gray-400" />,
          title: 'No matching recipes found',
          description: 'Try adding more ingredients or adjusting your filters',
          action: null
        };
      default:
        return {
          icon: <div className="w-16 h-16 text-gray-400">🍳</div>,
          title: 'Something went wrong',
          description: 'Please try again',
          action: null
        };
    }
  };

  const content = getContent();

  return (
    <div className="text-center py-16">
      <div className="mb-4 flex justify-center">
        {content.icon}
      </div>
      <h3 className="text-xl font-semibold text-gray-900 mb-2">{content.title}</h3>
      <p className="text-gray-600 mb-6 max-w-md mx-auto">{content.description}</p>
      {content.action}
    </div>
  );
}