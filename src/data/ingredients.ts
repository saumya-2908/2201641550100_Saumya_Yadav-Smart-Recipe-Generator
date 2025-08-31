import { Ingredient } from '../types';

export const INGREDIENTS: Ingredient[] = [
  // Proteins
  { id: 'chicken-breast', name: 'Chicken Breast', category: 'Protein', commonSubstitutes: ['Turkey Breast', 'Tofu'] },
  { id: 'salmon', name: 'Salmon', category: 'Protein', commonSubstitutes: ['Tuna', 'Cod'] },
  { id: 'ground-beef', name: 'Ground Beef', category: 'Protein', commonSubstitutes: ['Ground Turkey', 'Lentils'] },
  { id: 'eggs', name: 'Eggs', category: 'Protein', commonSubstitutes: ['Flax Eggs', 'Chia Eggs'] },
  { id: 'tofu', name: 'Tofu', category: 'Protein', commonSubstitutes: ['Tempeh', 'Seitan'] },
  { id: 'black-beans', name: 'Black Beans', category: 'Protein', commonSubstitutes: ['Kidney Beans', 'Chickpeas'] },
  
  // Vegetables
  { id: 'broccoli', name: 'Broccoli', category: 'Vegetable', commonSubstitutes: ['Cauliflower', 'Brussels Sprouts'] },
  { id: 'spinach', name: 'Spinach', category: 'Vegetable', commonSubstitutes: ['Kale', 'Arugula'] },
  { id: 'tomatoes', name: 'Tomatoes', category: 'Vegetable', commonSubstitutes: ['Cherry Tomatoes', 'Canned Tomatoes'] },
  { id: 'onion', name: 'Onion', category: 'Vegetable', commonSubstitutes: ['Shallots', 'Green Onions'] },
  { id: 'garlic', name: 'Garlic', category: 'Vegetable', commonSubstitutes: ['Garlic Powder', 'Shallots'] },
  { id: 'bell-peppers', name: 'Bell Peppers', category: 'Vegetable', commonSubstitutes: ['Poblano Peppers', 'Sweet Peppers'] },
  { id: 'carrots', name: 'Carrots', category: 'Vegetable', commonSubstitutes: ['Parsnips', 'Sweet Potatoes'] },
  { id: 'mushrooms', name: 'Mushrooms', category: 'Vegetable', commonSubstitutes: ['Zucchini', 'Eggplant'] },
  
  // Grains & Starches
  { id: 'rice', name: 'Rice', category: 'Grain', commonSubstitutes: ['Quinoa', 'Cauliflower Rice'] },
  { id: 'pasta', name: 'Pasta', category: 'Grain', commonSubstitutes: ['Zucchini Noodles', 'Rice Noodles'] },
  { id: 'bread', name: 'Bread', category: 'Grain', commonSubstitutes: ['Gluten-Free Bread', 'Lettuce Wraps'] },
  { id: 'potatoes', name: 'Potatoes', category: 'Grain', commonSubstitutes: ['Sweet Potatoes', 'Cauliflower'] },
  { id: 'quinoa', name: 'Quinoa', category: 'Grain', commonSubstitutes: ['Brown Rice', 'Bulgur'] },
  
  // Dairy
  { id: 'milk', name: 'Milk', category: 'Dairy', commonSubstitutes: ['Almond Milk', 'Oat Milk'] },
  { id: 'cheese', name: 'Cheese', category: 'Dairy', commonSubstitutes: ['Nutritional Yeast', 'Cashew Cheese'] },
  { id: 'yogurt', name: 'Yogurt', category: 'Dairy', commonSubstitutes: ['Coconut Yogurt', 'Almond Yogurt'] },
  { id: 'butter', name: 'Butter', category: 'Dairy', commonSubstitutes: ['Olive Oil', 'Coconut Oil'] },
  
  // Pantry Items
  { id: 'olive-oil', name: 'Olive Oil', category: 'Pantry', commonSubstitutes: ['Avocado Oil', 'Coconut Oil'] },
  { id: 'salt', name: 'Salt', category: 'Pantry', commonSubstitutes: ['Sea Salt', 'Himalayan Salt'] },
  { id: 'pepper', name: 'Black Pepper', category: 'Pantry', commonSubstitutes: ['White Pepper', 'Cayenne'] },
  { id: 'flour', name: 'All-Purpose Flour', category: 'Pantry', commonSubstitutes: ['Almond Flour', 'Coconut Flour'] },
  { id: 'sugar', name: 'Sugar', category: 'Pantry', commonSubstitutes: ['Honey', 'Maple Syrup'] },
  
  // Herbs & Spices
  { id: 'basil', name: 'Fresh Basil', category: 'Herbs', commonSubstitutes: ['Dried Basil', 'Oregano'] },
  { id: 'cilantro', name: 'Cilantro', category: 'Herbs', commonSubstitutes: ['Parsley', 'Green Onions'] },
  { id: 'cumin', name: 'Cumin', category: 'Spices', commonSubstitutes: ['Coriander', 'Chili Powder'] },
  { id: 'paprika', name: 'Paprika', category: 'Spices', commonSubstitutes: ['Chili Powder', 'Cayenne'] },
];

export const getIngredientById = (id: string): Ingredient | undefined => {
  return INGREDIENTS.find(ingredient => ingredient.id === id);
};

export const searchIngredients = (query: string): Ingredient[] => {
  if (!query.trim()) return INGREDIENTS;
  
  const lowercaseQuery = query.toLowerCase();
  return INGREDIENTS.filter(ingredient => 
    ingredient.name.toLowerCase().includes(lowercaseQuery) ||
    ingredient.category.toLowerCase().includes(lowercaseQuery)
  );
};