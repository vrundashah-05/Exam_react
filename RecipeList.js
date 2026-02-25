import { useEffect, useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { fetchRecipes } from '../redux/recipeActions';
import RecipeDetails from './RecipeDetails';

export default function RecipeList() {
  const dispatch = useDispatch();
  const { recipes } = useSelector(state => state.recipes);

  const [sort, setSort] = useState('date');        // Sort by date or name
  const [categoryFilter, setCategoryFilter] = useState('All');  // Filter by category
  const [search, setSearch] = useState('');       // Filter by ingredient search

  useEffect(() => {
    dispatch(fetchRecipes());
  }, [dispatch]);

  // Get unique categories for filter dropdown
  const categories = ['All', ...new Set(recipes.map(r => r.category).filter(Boolean))];

  // Apply filtering
  let filteredRecipes = recipes.filter(recipe => {
    const matchCategory = categoryFilter === 'All' || recipe.category === categoryFilter;
    const matchSearch = recipe.ingredients.toLowerCase().includes(search.toLowerCase());
    return matchCategory && matchSearch;
  });

  // Apply sorting
  filteredRecipes.sort((a, b) => {
    if (sort === 'name') return a.title.localeCompare(b.title);
    return new Date(b.dateAdded) - new Date(a.dateAdded);
  });

  return (
    <div className="container mt-3">
      <h2>All Recipes</h2>

      <div className="row mb-3">
        <div className="col-md-4">
          <select className="form-select" value={sort} onChange={e => setSort(e.target.value)}>
            <option value="date">Sort by Date</option>
            <option value="name">Sort by Name</option>
          </select>
        </div>
        <div className="col-md-4">
          <select className="form-select" value={categoryFilter} onChange={e => setCategoryFilter(e.target.value)}>
            {categories.map(cat => (
              <option key={cat} value={cat}>{cat}</option>
            ))}
          </select>
        </div>
        <div className="col-md-4">
          <input 
            type="text" 
            className="form-control" 
            placeholder="Search by ingredient" 
            value={search} 
            onChange={e => setSearch(e.target.value)} 
          />
        </div>
      </div>

      {filteredRecipes.length === 0 ? (
        <p>No recipes found.</p>
      ) : (
        filteredRecipes.map(recipe => <RecipeDetails key={recipe.id} recipe={recipe} />)
      )}
    </div>
  );
}