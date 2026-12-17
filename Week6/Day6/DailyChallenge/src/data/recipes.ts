export interface Recipe {
  id: number;
  name: string;
  description: string;
  ingredients: string[];
  steps: string[];
  preparationTime: number;
  cookingTime: number;
}

const recipes: Recipe[] = [
  { id: 1, name: 'Tomato pasta', description: 'Simple Italian pasta with tomato sauce.', ingredients: ['pasta', 'tomato', 'garlic', 'olive oil'], steps: ['Cook the pasta according to the packet.', 'Sauté garlic in olive oil, add chopped tomato and simmer.', 'Drain pasta and toss with sauce.'], preparationTime: 10, cookingTime: 20 },
  { id: 2, name: 'Vegetable omelette', description: 'A quick and colorful breakfast.', ingredients: ['eggs', 'tomato', 'spinach', 'olive oil'], steps: ['Beat eggs in a bowl.', 'Sauté chopped vegetables.', 'Add eggs and cook until set.'], preparationTime: 5, cookingTime: 10 },
  { id: 3, name: 'Lemon chicken', description: 'Chicken with a bright lemon dressing.', ingredients: ['chicken', 'lemon', 'garlic', 'olive oil'], steps: ['Mix lemon juice, garlic and olive oil.', 'Coat chicken with the mixture.', 'Bake at 200°C until internal temperature reaches 74°C.'], preparationTime: 10, cookingTime: 30 },
  { id: 4, name: 'Chickpea salad', description: 'Fresh salad with chickpeas and vegetables.', ingredients: ['chickpeas', 'cucumber', 'tomato', 'lemon'], steps: ['Drain canned chickpeas.', 'Chop cucumber and tomato.', 'Mix together with lemon juice.'], preparationTime: 15, cookingTime: 0 },
  { id: 5, name: 'Banana pancakes', description: 'Easy breakfast pancakes.', ingredients: ['banana', 'eggs', 'flour', 'milk'], steps: ['Mash banana and mix with remaining ingredients.', 'Pour small portions into a heated pan.', 'Cook on both sides until golden and set.'], preparationTime: 10, cookingTime: 15 }
];

export async function searchRecipes(query: string): Promise<Recipe[]> {
  await new Promise<void>(resolve => setTimeout(resolve, 500));
  const terms = query.toLowerCase().split(/[,\s]+/).filter(Boolean);
  if (!terms.length) return [];
  return recipes.filter(recipe => terms.some(term => recipe.ingredients.some(ingredient => ingredient.toLowerCase().includes(term))));
}
// W6D6
