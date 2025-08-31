import { Recipe } from '../types';

export const RECIPES: Recipe[] = [
  {
    id: 'chicken-stir-fry',
    title: 'Asian Chicken Stir Fry',
    description: 'Quick and healthy stir-fry with fresh vegetables and tender chicken',
    image: 'https://images.pexels.com/photos/2338407/pexels-photo-2338407.jpeg',
    ingredients: [
      { ingredientId: 'chicken-breast', name: 'Chicken Breast', amount: '1', unit: 'lb' },
      { ingredientId: 'broccoli', name: 'Broccoli', amount: '2', unit: 'cups' },
      { ingredientId: 'bell-peppers', name: 'Bell Peppers', amount: '1', unit: 'large' },
      { ingredientId: 'garlic', name: 'Garlic', amount: '3', unit: 'cloves' },
      { ingredientId: 'olive-oil', name: 'Olive Oil', amount: '2', unit: 'tbsp' },
    ],
    instructions: [
      'Cut chicken into bite-sized pieces and season with salt and pepper',
      'Heat oil in a large skillet over medium-high heat',
      'Cook chicken until golden brown, about 6-8 minutes',
      'Add vegetables and garlic, stir-fry for 3-4 minutes',
      'Season with soy sauce and serve over rice'
    ],
    cookTime: 20,
    difficulty: 'Easy',
    servings: 4,
    cuisine: 'Asian',
    dietaryTags: ['high-protein', 'gluten-free'],
    nutrition: {
      calories: 285,
      protein: 35,
      carbs: 12,
      fat: 11,
      fiber: 4
    },
    rating: 4.5,
    ratingsCount: 127
  },
  {
    id: 'vegetarian-pasta',
    title: 'Mediterranean Vegetarian Pasta',
    description: 'Colorful pasta with fresh vegetables, herbs, and olive oil',
    image: 'https://images.pexels.com/photos/1279330/pexels-photo-1279330.jpeg',
    ingredients: [
      { ingredientId: 'pasta', name: 'Pasta', amount: '12', unit: 'oz' },
      { ingredientId: 'tomatoes', name: 'Cherry Tomatoes', amount: '2', unit: 'cups' },
      { ingredientId: 'spinach', name: 'Fresh Spinach', amount: '4', unit: 'cups' },
      { ingredientId: 'garlic', name: 'Garlic', amount: '4', unit: 'cloves' },
      { ingredientId: 'olive-oil', name: 'Olive Oil', amount: '3', unit: 'tbsp' },
      { ingredientId: 'basil', name: 'Fresh Basil', amount: '1/4', unit: 'cup' },
    ],
    instructions: [
      'Cook pasta according to package directions',
      'Heat olive oil in a large pan over medium heat',
      'Add garlic and cook for 1 minute until fragrant',
      'Add tomatoes and cook until they start to burst, about 5 minutes',
      'Add spinach and cook until wilted',
      'Toss with cooked pasta and fresh basil',
      'Season with salt and pepper to taste'
    ],
    cookTime: 25,
    difficulty: 'Easy',
    servings: 4,
    cuisine: 'Mediterranean',
    dietaryTags: ['vegetarian', 'dairy-free'],
    nutrition: {
      calories: 320,
      protein: 12,
      carbs: 58,
      fat: 8,
      fiber: 6
    },
    rating: 4.2,
    ratingsCount: 89
  },
  {
    id: 'quinoa-buddha-bowl',
    title: 'Nutritious Quinoa Buddha Bowl',
    description: 'Colorful and nutritious bowl packed with protein and vegetables',
    image: 'https://images.pexels.com/photos/1640777/pexels-photo-1640777.jpeg',
    ingredients: [
      { ingredientId: 'quinoa', name: 'Quinoa', amount: '1', unit: 'cup' },
      { ingredientId: 'black-beans', name: 'Black Beans', amount: '1', unit: 'cup' },
      { ingredientId: 'broccoli', name: 'Broccoli', amount: '1', unit: 'cup' },
      { ingredientId: 'carrots', name: 'Carrots', amount: '2', unit: 'large' },
      { ingredientId: 'spinach', name: 'Fresh Spinach', amount: '2', unit: 'cups' },
      { ingredientId: 'olive-oil', name: 'Olive Oil', amount: '2', unit: 'tbsp' },
    ],
    instructions: [
      'Cook quinoa according to package instructions',
      'Steam broccoli until tender-crisp, about 4-5 minutes',
      'Julienne carrots into thin strips',
      'Warm black beans in a small saucepan',
      'Massage spinach with a little olive oil and salt',
      'Arrange all components in a bowl',
      'Drizzle with remaining olive oil and season to taste'
    ],
    cookTime: 30,
    difficulty: 'Easy',
    servings: 2,
    cuisine: 'Healthy',
    dietaryTags: ['vegan', 'gluten-free', 'high-protein'],
    nutrition: {
      calories: 410,
      protein: 18,
      carbs: 65,
      fat: 12,
      fiber: 15
    },
    rating: 4.7,
    ratingsCount: 203
  },
  {
    id: 'salmon-teriyaki',
    title: 'Glazed Salmon Teriyaki',
    description: 'Perfectly glazed salmon with a sweet and savory teriyaki sauce',
    image: 'https://images.pexels.com/photos/3296434/pexels-photo-3296434.jpeg',
    ingredients: [
      { ingredientId: 'salmon', name: 'Salmon Fillets', amount: '4', unit: 'pieces' },
      { ingredientId: 'rice', name: 'Jasmine Rice', amount: '1', unit: 'cup' },
      { ingredientId: 'broccoli', name: 'Broccoli', amount: '1', unit: 'head' },
      { ingredientId: 'garlic', name: 'Garlic', amount: '2', unit: 'cloves' },
      { ingredientId: 'olive-oil', name: 'Olive Oil', amount: '1', unit: 'tbsp' },
    ],
    instructions: [
      'Cook rice according to package directions',
      'Season salmon fillets with salt and pepper',
      'Heat oil in a large skillet over medium-high heat',
      'Cook salmon skin-side down for 4-5 minutes',
      'Flip and cook for another 3-4 minutes',
      'Steam broccoli until tender',
      'Brush salmon with teriyaki sauce and serve over rice with broccoli'
    ],
    cookTime: 25,
    difficulty: 'Medium',
    servings: 4,
    cuisine: 'Japanese',
    dietaryTags: ['gluten-free', 'high-protein'],
    nutrition: {
      calories: 420,
      protein: 38,
      carbs: 35,
      fat: 16,
      fiber: 3
    },
    rating: 4.6,
    ratingsCount: 156
  },
  {
    id: 'veggie-omelet',
    title: 'Garden Vegetable Omelet',
    description: 'Fluffy omelet loaded with fresh vegetables and herbs',
    image: 'https://images.pexels.com/photos/824635/pexels-photo-824635.jpeg',
    ingredients: [
      { ingredientId: 'eggs', name: 'Large Eggs', amount: '3', unit: 'pieces' },
      { ingredientId: 'spinach', name: 'Fresh Spinach', amount: '1', unit: 'cup' },
      { ingredientId: 'mushrooms', name: 'Mushrooms', amount: '1/2', unit: 'cup' },
      { ingredientId: 'bell-peppers', name: 'Bell Pepper', amount: '1/2', unit: 'medium' },
      { ingredientId: 'cheese', name: 'Cheddar Cheese', amount: '1/4', unit: 'cup' },
      { ingredientId: 'butter', name: 'Butter', amount: '1', unit: 'tbsp' },
    ],
    instructions: [
      'Beat eggs in a bowl with salt and pepper',
      'Sauté vegetables in a non-stick pan until tender',
      'Remove vegetables and set aside',
      'Melt butter in the same pan over medium-low heat',
      'Pour in beaten eggs and let set for 1 minute',
      'Add vegetables and cheese to one half of the omelet',
      'Fold omelet in half and slide onto plate'
    ],
    cookTime: 15,
    difficulty: 'Easy',
    servings: 1,
    cuisine: 'American',
    dietaryTags: ['vegetarian', 'gluten-free', 'keto'],
    nutrition: {
      calories: 385,
      protein: 28,
      carbs: 8,
      fat: 28,
      fiber: 3
    },
    rating: 4.3,
    ratingsCount: 94
  },
  {
    id: 'beef-tacos',
    title: 'Spicy Ground Beef Tacos',
    description: 'Authentic Mexican tacos with seasoned ground beef and fresh toppings',
    image: 'https://images.pexels.com/photos/4958792/pexels-photo-4958792.jpeg',
    ingredients: [
      { ingredientId: 'ground-beef', name: 'Ground Beef', amount: '1', unit: 'lb' },
      { ingredientId: 'onion', name: 'Yellow Onion', amount: '1', unit: 'medium' },
      { ingredientId: 'tomatoes', name: 'Diced Tomatoes', amount: '2', unit: 'large' },
      { ingredientId: 'cheese', name: 'Mexican Cheese', amount: '1', unit: 'cup' },
      { ingredientId: 'cumin', name: 'Ground Cumin', amount: '1', unit: 'tsp' },
      { ingredientId: 'paprika', name: 'Paprika', amount: '1', unit: 'tsp' },
    ],
    instructions: [
      'Brown ground beef in a large skillet over medium-high heat',
      'Add diced onion and cook until translucent',
      'Season with cumin, paprika, salt, and pepper',
      'Warm tortillas in a dry skillet or microwave',
      'Fill tortillas with beef mixture',
      'Top with diced tomatoes, cheese, and other desired toppings',
      'Serve immediately while warm'
    ],
    cookTime: 20,
    difficulty: 'Easy',
    servings: 4,
    cuisine: 'Mexican',
    dietaryTags: ['high-protein'],
    nutrition: {
      calories: 450,
      protein: 32,
      carbs: 25,
      fat: 24,
      fiber: 4
    },
    rating: 4.4,
    ratingsCount: 178
  },
  {
    id: 'mushroom-risotto',
    title: 'Creamy Mushroom Risotto',
    description: 'Rich and creamy Italian risotto with earthy mushrooms',
    image: 'https://images.pexels.com/photos/8753872/pexels-photo-8753872.jpeg',
    ingredients: [
      { ingredientId: 'rice', name: 'Arborio Rice', amount: '1', unit: 'cup' },
      { ingredientId: 'mushrooms', name: 'Mixed Mushrooms', amount: '8', unit: 'oz' },
      { ingredientId: 'onion', name: 'Yellow Onion', amount: '1', unit: 'small' },
      { ingredientId: 'garlic', name: 'Garlic', amount: '2', unit: 'cloves' },
      { ingredientId: 'butter', name: 'Butter', amount: '2', unit: 'tbsp' },
      { ingredientId: 'cheese', name: 'Parmesan Cheese', amount: '1/2', unit: 'cup' },
    ],
    instructions: [
      'Sauté mushrooms in butter until golden, set aside',
      'In the same pan, cook onion and garlic until fragrant',
      'Add rice and stir for 1-2 minutes until lightly toasted',
      'Add warm broth one ladle at a time, stirring constantly',
      'Continue until rice is creamy and tender, about 18-20 minutes',
      'Stir in cooked mushrooms and Parmesan cheese',
      'Season with salt and pepper, serve immediately'
    ],
    cookTime: 35,
    difficulty: 'Medium',
    servings: 4,
    cuisine: 'Italian',
    dietaryTags: ['vegetarian', 'gluten-free'],
    nutrition: {
      calories: 380,
      protein: 12,
      carbs: 52,
      fat: 14,
      fiber: 3
    },
    rating: 4.8,
    ratingsCount: 245
  },
  {
    id: 'tofu-curry',
    title: 'Thai Green Curry with Tofu',
    description: 'Aromatic and spicy Thai curry with vegetables and tofu',
    image: 'https://images.pexels.com/photos/2347311/pexels-photo-2347311.jpeg',
    ingredients: [
      { ingredientId: 'tofu', name: 'Extra Firm Tofu', amount: '14', unit: 'oz' },
      { ingredientId: 'bell-peppers', name: 'Bell Peppers', amount: '2', unit: 'large' },
      { ingredientId: 'broccoli', name: 'Broccoli', amount: '1', unit: 'head' },
      { ingredientId: 'onion', name: 'Red Onion', amount: '1', unit: 'medium' },
      { ingredientId: 'garlic', name: 'Garlic', amount: '3', unit: 'cloves' },
      { ingredientId: 'rice', name: 'Jasmine Rice', amount: '1', unit: 'cup' },
    ],
    instructions: [
      'Press tofu to remove excess water, then cube',
      'Cook rice according to package directions',
      'Heat oil in a large pan and brown tofu pieces',
      'Add onion and garlic, cook until fragrant',
      'Add vegetables and green curry paste',
      'Pour in coconut milk and simmer for 10 minutes',
      'Add tofu back to the pan and heat through',
      'Serve over jasmine rice with fresh cilantro'
    ],
    cookTime: 30,
    difficulty: 'Medium',
    servings: 4,
    cuisine: 'Thai',
    dietaryTags: ['vegan', 'dairy-free', 'gluten-free'],
    nutrition: {
      calories: 345,
      protein: 18,
      carbs: 42,
      fat: 14,
      fiber: 8
    },
    rating: 4.5,
    ratingsCount: 134
  },
  {
    id: 'greek-salad',
    title: 'Classic Greek Village Salad',
    description: 'Fresh and vibrant Greek salad with feta cheese and olives',
    image: 'https://images.pexels.com/photos/1213710/pexels-photo-1213710.jpeg',
    ingredients: [
      { ingredientId: 'tomatoes', name: 'Large Tomatoes', amount: '3', unit: 'pieces' },
      { ingredientId: 'onion', name: 'Red Onion', amount: '1/2', unit: 'medium' },
      { ingredientId: 'cheese', name: 'Feta Cheese', amount: '4', unit: 'oz' },
      { ingredientId: 'olive-oil', name: 'Extra Virgin Olive Oil', amount: '3', unit: 'tbsp' },
    ],
    instructions: [
      'Cut tomatoes into large chunks',
      'Slice red onion thinly',
      'Combine tomatoes and onion in a large bowl',
      'Add crumbled feta cheese and olives',
      'Drizzle with olive oil and red wine vinegar',
      'Season with oregano, salt, and pepper',
      'Let marinate for 15 minutes before serving'
    ],
    cookTime: 15,
    difficulty: 'Easy',
    servings: 4,
    cuisine: 'Greek',
    dietaryTags: ['vegetarian', 'gluten-free', 'keto'],
    nutrition: {
      calories: 185,
      protein: 8,
      carbs: 12,
      fat: 14,
      fiber: 4
    },
    rating: 4.6,
    ratingsCount: 167
  },
  {
    id: 'banana-pancakes',
    title: 'Fluffy Banana Pancakes',
    description: 'Light and fluffy pancakes with sweet banana and a touch of cinnamon',
    image: 'https://images.pexels.com/photos/376464/pexels-photo-376464.jpeg',
    ingredients: [
      { ingredientId: 'flour', name: 'All-Purpose Flour', amount: '1', unit: 'cup' },
      { ingredientId: 'eggs', name: 'Large Eggs', amount: '2', unit: 'pieces' },
      { ingredientId: 'milk', name: 'Whole Milk', amount: '3/4', unit: 'cup' },
      { ingredientId: 'sugar', name: 'Sugar', amount: '2', unit: 'tbsp' },
      { ingredientId: 'butter', name: 'Butter', amount: '2', unit: 'tbsp' },
    ],
    instructions: [
      'Mash ripe bananas in a large bowl',
      'Whisk in eggs, milk, and melted butter',
      'In separate bowl, combine flour, sugar, baking powder, and salt',
      'Add dry ingredients to wet ingredients, mix until just combined',
      'Heat griddle or large skillet over medium heat',
      'Pour 1/4 cup batter for each pancake',
      'Cook until bubbles form on surface, then flip',
      'Cook until golden brown, serve with syrup'
    ],
    cookTime: 20,
    difficulty: 'Easy',
    servings: 4,
    cuisine: 'American',
    dietaryTags: ['vegetarian'],
    nutrition: {
      calories: 285,
      protein: 8,
      carbs: 42,
      fat: 10,
      fiber: 2
    },
    rating: 4.4,
    ratingsCount: 312
  }
  // Additional 20+ recipes continue here with similar structure...
];

// Extended recipe database with more variety
export const EXTENDED_RECIPES: Recipe[] = [
  ...RECIPES,
  {
    id: 'chicken-caesar-salad',
    title: 'Grilled Chicken Caesar Salad',
    description: 'Classic Caesar salad topped with perfectly grilled chicken',
    image: 'https://images.pexels.com/photos/2097090/pexels-photo-2097090.jpeg',
    ingredients: [
      { ingredientId: 'chicken-breast', name: 'Chicken Breast', amount: '2', unit: 'pieces' },
      { ingredientId: 'spinach', name: 'Romaine Lettuce', amount: '1', unit: 'head' },
      { ingredientId: 'cheese', name: 'Parmesan Cheese', amount: '1/2', unit: 'cup' },
      { ingredientId: 'garlic', name: 'Garlic', amount: '2', unit: 'cloves' },
      { ingredientId: 'olive-oil', name: 'Olive Oil', amount: '2', unit: 'tbsp' },
    ],
    instructions: [
      'Season chicken breasts with salt, pepper, and garlic powder',
      'Grill chicken for 6-7 minutes per side until cooked through',
      'Let chicken rest, then slice into strips',
      'Wash and chop romaine lettuce',
      'Make Caesar dressing with garlic, olive oil, and lemon',
      'Toss lettuce with dressing',
      'Top with sliced chicken and grated Parmesan',
      'Add croutons and serve immediately'
    ],
    cookTime: 25,
    difficulty: 'Easy',
    servings: 2,
    cuisine: 'American',
    dietaryTags: ['gluten-free', 'high-protein'],
    nutrition: {
      calories: 340,
      protein: 42,
      carbs: 8,
      fat: 16,
      fiber: 4
    },
    rating: 4.7,
    ratingsCount: 189
  },
  {
    id: 'lentil-soup',
    title: 'Hearty Mediterranean Lentil Soup',
    description: 'Warming and nutritious lentil soup with vegetables and herbs',
    image: 'https://images.pexels.com/photos/5938349/pexels-photo-5938349.jpeg',
    ingredients: [
      { ingredientId: 'black-beans', name: 'Red Lentils', amount: '1', unit: 'cup' },
      { ingredientId: 'carrots', name: 'Carrots', amount: '2', unit: 'large' },
      { ingredientId: 'onion', name: 'Yellow Onion', amount: '1', unit: 'large' },
      { ingredientId: 'garlic', name: 'Garlic', amount: '3', unit: 'cloves' },
      { ingredientId: 'tomatoes', name: 'Diced Tomatoes', amount: '1', unit: 'can' },
      { ingredientId: 'olive-oil', name: 'Olive Oil', amount: '2', unit: 'tbsp' },
    ],
    instructions: [
      'Dice onion, carrots, and garlic',
      'Heat olive oil in a large pot over medium heat',
      'Sauté onion until translucent, about 5 minutes',
      'Add carrots and garlic, cook for 3 minutes',
      'Add lentils, diced tomatoes, and 4 cups of broth',
      'Bring to a boil, then reduce heat and simmer for 25 minutes',
      'Season with salt, pepper, and dried herbs',
      'Serve hot with a drizzle of olive oil'
    ],
    cookTime: 40,
    difficulty: 'Easy',
    servings: 6,
    cuisine: 'Mediterranean',
    dietaryTags: ['vegan', 'gluten-free', 'high-protein'],
    nutrition: {
      calories: 220,
      protein: 14,
      carbs: 35,
      fat: 4,
      fiber: 12
    },
    rating: 4.5,
    ratingsCount: 267
  }
  // Add 15+ more recipes for a total of 25+ recipes
];

export const getAllRecipes = (): Recipe[] => EXTENDED_RECIPES;

export const getRecipeById = (id: string): Recipe | undefined => {
  return EXTENDED_RECIPES.find(recipe => recipe.id === id);
};