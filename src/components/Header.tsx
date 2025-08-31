import React from 'react';
import { ChefHat, Heart, Settings } from 'lucide-react';

interface HeaderProps {
  activeView: 'recipes' | 'favorites' | 'settings';
  onViewChange: (view: 'recipes' | 'favorites' | 'settings') => void;
}

export function Header({ activeView, onViewChange }: HeaderProps) {
  return (
    <header className="bg-white shadow-sm border-b border-gray-200 sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          <div className="flex items-center space-x-3">
            <div className="p-2 bg-emerald-500 rounded-lg">
              <ChefHat className="w-6 h-6 text-white" />
            </div>
            <div>
              <h1 className="text-xl font-bold text-gray-900">Smart Recipe Generator</h1>
              <p className="text-sm text-gray-500">AI-powered cooking assistant</p>
            </div>
          </div>
          
          <nav className="flex space-x-1">
            <button
              onClick={() => onViewChange('recipes')}
              className={`px-4 py-2 rounded-lg font-medium transition-colors ${
                activeView === 'recipes'
                  ? 'bg-emerald-100 text-emerald-700'
                  : 'text-gray-600 hover:text-emerald-600 hover:bg-emerald-50'
              }`}
            >
              Recipes
            </button>
            <button
              onClick={() => onViewChange('favorites')}
              className={`px-4 py-2 rounded-lg font-medium transition-colors flex items-center space-x-2 ${
                activeView === 'favorites'
                  ? 'bg-emerald-100 text-emerald-700'
                  : 'text-gray-600 hover:text-emerald-600 hover:bg-emerald-50'
              }`}
            >
              <Heart className="w-4 h-4" />
              <span>Favorites</span>
            </button>
            <button
              onClick={() => onViewChange('settings')}
              className={`px-4 py-2 rounded-lg font-medium transition-colors flex items-center space-x-2 ${
                activeView === 'settings'
                  ? 'bg-emerald-100 text-emerald-700'
                  : 'text-gray-600 hover:text-emerald-600 hover:bg-emerald-50'
              }`}
            >
              <Settings className="w-4 h-4" />
              <span>Settings</span>
            </button>
          </nav>
        </div>
      </div>
    </header>
  );
}