import React from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { RootState, AppDispatch } from '../store';
import { selectRecipe } from '../slices/recipesSlice';
const RecipeList: React.FC = () => {
  const { recipes, status, error } = useSelector((state: RootState) => state.recipes);
  const dispatch = useDispatch<AppDispatch>();
  if (status === 'idle') return <p>Enter an ingredient to discover recipes.</p>;
  if (status === 'loading') return <p role="status"><span className="spinner" /> Searching recipes...</p>;
  if (status === 'failed') return <p role="alert">{error}</p>;
  if (!recipes.length) return <p role="status">No recipes found. Try different ingredients.</p>;
  return <section aria-label="Search results"><h2>{recipes.length} recipes found</h2><div className="recipe-grid">{recipes.map(recipe => <article className="recipe" key={recipe.id}><h3>{recipe.name}</h3><p>{recipe.description}</p><p className="time">{recipe.preparationTime + recipe.cookingTime} min total</p><button onClick={() => dispatch(selectRecipe(recipe.id))}>View Details</button></article>)}</div></section>;
};
export default RecipeList;
// W6D6
