import { useState } from 'react';
import { useDispatch } from 'react-redux';
import { updateRecipe, deleteRecipe } from '../redux/recipeActions';

export default function RecipeDetails({ recipe }) {
  const dispatch = useDispatch();
  const [editing, setEditing] = useState(false);
  const [title, setTitle] = useState(recipe.title);
  const [ingredients, setIngredients] = useState(recipe.ingredients);
  const [category, setCategory] = useState(recipe.category);

  const handleUpdate = () => {
    dispatch(updateRecipe(recipe.id, { ...recipe, title, ingredients, category }));
    setEditing(false);
  };

  return (
    <div className="card mb-3">
      <div className="card-body">
        {editing ? (
          <>
            <input className="form-control mb-2" value={title} onChange={e => setTitle(e.target.value)} />
            <input className="form-control mb-2" value={ingredients} onChange={e => setIngredients(e.target.value)} />
            <input className="form-control mb-2" value={category} onChange={e => setCategory(e.target.value)} />
            <button className="btn btn-primary me-2" onClick={handleUpdate}>Save</button>
            <button className="btn btn-secondary" onClick={() => setEditing(false)}>Cancel</button>
          </>
        ) : (
          <>
            <h5 className="card-title">{recipe.title}</h5>
            <p><strong>Ingredients:</strong> {recipe.ingredients}</p>
            <p><strong>Category:</strong> {recipe.category}</p>
            <button className="btn btn-warning me-2" onClick={() => setEditing(true)}>Edit</button>
            <button className="btn btn-danger" onClick={() => dispatch(deleteRecipe(recipe.id))}>Delete</button>
          </>
        )}
      </div>
    </div>
  );
}