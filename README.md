# Smart Recipe Generator

An AI-powered recipe application that suggests personalized recipes based on available ingredients, with photo recognition capabilities and intelligent recipe matching.

## Features

### 🥘 Core Functionality
- **Ingredient Recognition**: Upload photos of ingredients for automatic detection
- **Smart Recipe Matching**: Advanced algorithm matches recipes based on available ingredients
- **Recipe Database**: 25+ curated recipes with detailed nutritional information
- **Substitution Suggestions**: Intelligent ingredient substitution recommendations

### 🎯 Filtering & Customization
- **Dietary Filters**: Vegetarian, vegan, gluten-free, keto, and more
- **Difficulty Levels**: Easy, medium, and hard recipe options
- **Cooking Time**: Filter by preparation and cooking duration
- **Cuisine Types**: Multiple international cuisine options
- **Serving Size Adjustment**: Dynamic scaling of ingredients and nutrition

### 👤 User Experience
- **Favorites System**: Save and organize preferred recipes
- **Rating System**: Rate recipes and get personalized recommendations
- **User Preferences**: Customizable dietary restrictions and preferences
- **Mobile Responsive**: Optimized for all device sizes

### 🎨 Design Features
- **Modern UI**: Clean, intuitive interface with subtle animations
- **Visual Feedback**: Loading states, hover effects, and micro-interactions
- **Accessibility**: Proper focus states and keyboard navigation
- **Performance**: Optimized rendering and smooth transitions

## Technology Stack

- **Frontend**: React 18 with TypeScript
- **Styling**: Tailwind CSS with custom components
- **Icons**: Lucide React
- **State Management**: React hooks with localStorage persistence
- **Build Tool**: Vite for fast development and optimized builds

## Recipe Matching Algorithm

The application uses a sophisticated matching algorithm that:

1. **Calculates Match Scores**: Percentage of available ingredients for each recipe
2. **Suggests Substitutions**: Finds alternative ingredients from user's available items
3. **Prioritizes Results**: Ranks recipes by match score and user preferences
4. **Handles Missing Ingredients**: Provides clear feedback on what's needed

## Getting Started

1. Clone the repository
2. Install dependencies: `npm install`
3. Start development server: `npm run dev`
4. Open your browser to the provided localhost URL

## Project Structure

```
src/
├── components/           # Reusable UI components
├── hooks/               # Custom React hooks
├── data/                # Recipe and ingredient databases
├── types/               # TypeScript type definitions
└── App.tsx             # Main application component
```

## Error Handling

- Graceful fallbacks for missing data
- User-friendly error messages
- Loading states for better UX
- Input validation and sanitization

## Future Enhancements

- Real AI/ML ingredient recognition service integration
- User accounts and cloud synchronization
- Shopping list generation
- Meal planning features
- Community recipe sharing

  

## Links  
- 🌐 [Live Demo (Vercel)](https://smart-recipe-generator-unthinkable.netlify.app/)  
- 📂 [GitHub Repository]( https://github.com/saumya-2908/2201641550100_Saumya_Yadav-Smart-Recipe-Generator)  
