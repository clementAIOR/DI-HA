import { createAsyncThunk, createSlice, PayloadAction } from '@reduxjs/toolkit';
import { Recipe, searchRecipes } from '../data/recipes';
export interface RecipesState {
  recipes: Recipe[];
  selectedRecipe: Recipe | null;
  status: 'idle' | 'loading' | 'succeeded' | 'failed';
  error: string | null;
  requestId: string | null;
}
const initialState: RecipesState = { recipes: [], selectedRecipe: null, status: 'idle', error: null, requestId: null };
export const fetchRecipes = createAsyncThunk('recipes/fetchRecipes', async (ingredients: string) => searchRecipes(ingredients));
const recipesSlice = createSlice({
  name: 'recipes', initialState,
  reducers: {
    setRecipes: (state, action: PayloadAction<Recipe[]>) => { state.recipes = action.payload; state.selectedRecipe = null; state.status = 'succeeded'; state.requestId = null; state.error = null; },
    selectRecipe: (state, action: PayloadAction<number>) => { state.selectedRecipe = state.recipes.find(recipe => recipe.id === action.payload) || null; },
    clearSelectedRecipe: state => { state.selectedRecipe = null; }
  },
  extraReducers: builder => {
    builder.addCase(fetchRecipes.pending, (state, action) => { state.status = 'loading'; state.requestId = action.meta.requestId; state.error = null; state.selectedRecipe = null; state.recipes = []; })
      .addCase(fetchRecipes.fulfilled, (state, action) => { if (state.requestId !== action.meta.requestId) return; state.recipes = action.payload; state.status = 'succeeded'; state.requestId = null; })
      .addCase(fetchRecipes.rejected, (state, action) => { if (state.requestId !== action.meta.requestId) return; state.status = 'failed'; state.error = action.error.message || 'Search failed.'; state.requestId = null; });
  }
});
export const { setRecipes, selectRecipe, clearSelectedRecipe } = recipesSlice.actions;
export default recipesSlice.reducer;
// W6D6
