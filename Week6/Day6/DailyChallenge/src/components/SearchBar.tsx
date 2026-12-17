import React, { useState } from 'react';
import { useDispatch } from 'react-redux';
import { AppDispatch } from '../store';
import { fetchRecipes } from '../slices/recipesSlice';
const SearchBar: React.FC = () => {
  const [ingredients, setIngredients] = useState('');
  const dispatch = useDispatch<AppDispatch>();
  const handleSearch = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (ingredients.trim()) void dispatch(fetchRecipes(ingredients.trim()));
  };
  return <form onSubmit={handleSearch} className="search"><label htmlFor="ingredients">Search by ingredients</label><div className="search-row"><input id="ingredients" value={ingredients} onChange={event => setIngredients(event.target.value)} placeholder="tomato, eggs, lemon" required /><button disabled={!ingredients.trim()} type="submit">Search</button></div><small>Separate ingredients with commas or spaces.</small></form>;
};
export default SearchBar;
// W6D6
