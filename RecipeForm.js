import { useState } from 'react';
import { useDispatch } from 'react-redux';
import { addRecipe } from '../redux/recipeActions';
import { useNavigate } from 'react-router-dom';

export default function RecipeForm() {
  const [title, setTitle] = useState('');
  const [ingredients, setIngredients] = useState('');
  const [category, setCategory] = useState('');
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!title || !ingredients) {
      alert('Title and Ingredients are required');
      return;
    }
    dispatch(addRecipe({
      title,
      ingredients,
      category,
      dateAdded: new Date().toISOString().split('T')[0]
    }));
    navigate('/');
  };

  return (
    <div className="container mt-3">
      <h2>Add Recipe</h2>
      <form onSubmit={handleSubmit}>
        <input className="form-control mb-2" placeholder="Title" value={title} onChange={e => setTitle(e.target.value)} />
        <input className="form-control mb-2" placeholder="Ingredients" value={ingredients} onChange={e => setIngredients(e.target.value)} />
        <input className="form-control mb-2" placeholder="Category" value={category} onChange={e => setCategory(e.target.value)} />
        <button className="btn btn-success">Add Recipe</button>
      </form>
    </div>
  );
}