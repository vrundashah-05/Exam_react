import axios from 'axios';

const API_URL = 'http://localhost:5000/recipes';

// Fetch Recipes
export const fetchRecipes = () => async (dispatch) => {
  dispatch({ type: 'FETCH_RECIPES_REQUEST' });
  try {
    const res = await axios.get(API_URL);
    dispatch({ type: 'FETCH_RECIPES_SUCCESS', payload: res.data });
  } catch (err) {
    dispatch({ type: 'FETCH_RECIPES_FAILURE', payload: err.message });
  }
};

// Add Recipe
export const addRecipe = (recipe) => async (dispatch) => {
  const res = await axios.post(API_URL, recipe);
  dispatch({ type: 'ADD_RECIPE', payload: res.data });
};

// Update Recipe
export const updateRecipe = (id, recipe) => async (dispatch) => {
  const res = await axios.put(`${API_URL}/${id}`, recipe);
  dispatch({ type: 'UPDATE_RECIPE', payload: res.data });
};

// Delete Recipe
export const deleteRecipe = (id) => async (dispatch) => {
  await axios.delete(`${API_URL}/${id}`);
  dispatch({ type: 'DELETE_RECIPE', payload: id });
};