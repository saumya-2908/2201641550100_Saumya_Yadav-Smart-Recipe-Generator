import React, { useState, useEffect } from 'react';
import { Header } from './components/Header';
import { IngredientInput } from './components/IngredientInput';
import { RecipeGrid } from './components/RecipeGrid';
import { FilterPanel } from './components/FilterPanel';
import { LoadingSpinner } from './components/LoadingSpinner';
import { EmptyState } from './components/EmptyState';
import { SettingsPanel } from './components/SettingsPanel';
import { useRecipes } from './hooks/useRecipes';
import { useUserPreferences } from './hooks/useUserPreferences';
import { RecipeMatch } from './types';

function App() {
  const [activeView, setActiveView] = useState<'recipes' | 'favorites' | 'settings'>('recipes');
  const [selectedIngredients, setSelectedIngredients] = useState<string[]>([]);
  const [recipeMatches, setRecipeMatches] = useState<RecipeMatch[]>([]);
  const [isLoading, setIsLoading] = useState(false);
  const [showFilters, setShowFilters] = useState(false);

  const { recipes, allRecipes, filters, setFilters, matchRecipesByIngredients } = useRecipes();
  const { 
    preferences, 
    toggleFavoriteRecipe, 
    rateRecipe, 
    isFavorite, 
    getUserRating,
    setPreferences
  } = useUserPreferences();

  // Update recipe matches when ingredients change
  useEffect(() => {
    if (selectedIngredients.length > 0) {
      setIsLoading(true);
      setTimeout(() => {
        const matches = matchRecipesByIngredients(selectedIngredients);
        setRecipeMatches(matches);
        setIsLoading(false);
      }, 500);
    } else {
      setRecipeMatches([]);
    }
  }, [selectedIngredients, matchRecipesByIngredients]);

  const getDisplayRecipes = () => {
    switch (activeView) {
      case 'favorites':
        return allRecipes.filter(recipe => preferences.favoriteRecipes.includes(recipe.id));
      case 'recipes':
        return selectedIngredients.length > 0 ? [] : recipes;
      default:
        return [];
    }
  };

  const favoriteRecipes = preferences.favoriteRecipes;
  const ratedRecipes = preferences.ratedRecipes;

  return (
    <div className="min-h-screen bg-gray-50">
      <Header activeView={activeView} onViewChange={setActiveView} />
      
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {activeView === 'settings' ? (
          <SettingsPanel
            preferences={preferences}
            onUpdatePreferences={setPreferences}
          />
        ) : (
          <div className="grid lg:grid-cols-4 gap-6">
            <div className="lg:col-span-1 space-y-6">
              {activeView === 'recipes' && (
                <IngredientInput
                  selectedIngredients={selectedIngredients}
                  onIngredientsChange={setSelectedIngredients}
                />
              )}
              
              <div className="hidden lg:block">
                <FilterPanel
                  filters={filters}
                  onFiltersChange={setFilters}
                  isOpen={true}
                  onToggle={() => setShowFilters(!showFilters)}
                />
              </div>
            </div>

            <div className="lg:col-span-3">
              {activeView === 'recipes' && selectedIngredients.length === 0 && (
                <EmptyState
                  type="no-ingredients"
                  onAddIngredients={() => {
                    // Focus on ingredient input
                    document.querySelector('input[placeholder="Search ingredients..."]')?.focus();
                  }}
                />
              )}

              {activeView === 'favorites' && favoriteRecipes.length === 0 && (
                <EmptyState type="no-favorites" />
              )}

              {isLoading && <LoadingSpinner />}

              {!isLoading && activeView === 'recipes' && selectedIngredients.length > 0 && (
                <>
                  {recipeMatches.length === 0 ? (
                    <EmptyState type="no-matches" />
                  ) : (
                    <div>
                      <div className="mb-6">
                        <h2 className="text-2xl font-bold text-gray-900 mb-2">Recipe Suggestions</h2>
                        <p className="text-gray-600">
                          Found {recipeMatches.length} recipes based on your ingredients
                        </p>
                      </div>
                      <RecipeGrid
                        recipes={[]}
                        matches={recipeMatches}
                        favoriteRecipes={favoriteRecipes}
                        ratedRecipes={ratedRecipes}
                        onToggleFavorite={toggleFavoriteRecipe}
                        onRateRecipe={rateRecipe}
                      />
                    </div>
                  )}
                </>
              )}

              {!isLoading && activeView === 'recipes' && selectedIngredients.length === 0 && recipes.length > 0 && (
                <div>
                  <div className="mb-6">
                    <h2 className="text-2xl font-bold text-gray-900 mb-2">Popular Recipes</h2>
                    <p className="text-gray-600">
                      Discover our most loved recipes from around the world
                    </p>
                  </div>
                  <RecipeGrid
                    recipes={recipes}
                    favoriteRecipes={favoriteRecipes}
                    ratedRecipes={ratedRecipes}
                    onToggleFavorite={toggleFavoriteRecipe}
                    onRateRecipe={rateRecipe}
                  />
                </div>
              )}

              {activeView === 'favorites' && favoriteRecipes.length > 0 && (
                <div>
                  <div className="mb-6">
                    <h2 className="text-2xl font-bold text-gray-900 mb-2">Your Favorite Recipes</h2>
                    <p className="text-gray-600">
                      {favoriteRecipes.length} saved recipes
                    </p>
                  </div>
                  <RecipeGrid
                    recipes={getDisplayRecipes()}
                    favoriteRecipes={favoriteRecipes}
                    ratedRecipes={ratedRecipes}
                    onToggleFavorite={toggleFavoriteRecipe}
                    onRateRecipe={rateRecipe}
                  />
                </div>
              )}
            </div>
          </div>
        )}
      </main>

      {/* Mobile Filter Panel */}
      <div className="lg:hidden">
        <FilterPanel
          filters={filters}
          onFiltersChange={setFilters}
          isOpen={showFilters}
          onToggle={() => setShowFilters(!showFilters)}
        />
      </div>
    </div>
  );
}

export default App;