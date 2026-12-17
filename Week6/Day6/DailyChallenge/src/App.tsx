import React from 'react';
import { useSelector } from 'react-redux';
import { RootState } from './store';
import SearchBar from './components/SearchBar';
import RecipeList from './components/RecipeList';
import RecipeDetails from './components/RecipeDetails';
const App: React.FC = () => {
  const selectedRecipe = useSelector((state: RootState) => state.recipes.selectedRecipe);
  return <main><header><span>W6D6 · DAILY CHALLENGE</span><h1>Recipe Finder</h1><p>Find something delicious with ingredients you already have.</p></header><SearchBar />{selectedRecipe ? <RecipeDetails /> : <RecipeList />}</main>;
};
export default App;
// W6D6
