import React from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { RootState, AppDispatch } from '../store';
import { clearSelectedRecipe } from '../slices/recipesSlice';
const RecipeDetails: React.FC = () => {
  const recipe = useSelector((state: RootState) => state.recipes.selectedRecipe);
  const dispatch = useDispatch<AppDispatch>();
  if (!recipe) return null;
  return <article className="recipe details"><button className="secondary" onClick={() => dispatch(clearSelectedRecipe())}>Back to Recipes</button><h2>{recipe.name}</h2><p>{recipe.description}</p><p className="time">Preparation: {recipe.preparationTime} min · Cooking: {recipe.cookingTime} min</p><h3>Ingredients</h3><ul>{recipe.ingredients.map(ingredient => <li key={ingredient}>{ingredient}</li>)}</ul><h3>Preparation steps</h3><ol>{recipe.steps.map((step, index) => <li key={index}>{step}</li>)}</ol></article>;
};
export default RecipeDetails;
// W6D6
