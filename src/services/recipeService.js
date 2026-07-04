import axios from 'axios'

const normalizeBaseUrl = (value) => (value ? value.replace(/\/$/, '') : '');
const API_URL = normalizeBaseUrl(import.meta.env.VITE_RECIPE_API_URL || 'https://www.themealdb.com/api/json/v1/1');
const recipeApi = axios.create({
    baseURL: API_URL,
})


export const searchRecipes = async (query)=>{
    try{
        const response = await recipeApi.get(`/search.php?s=${query}`);
        return response.data.meals || [];

    }catch(error){
        console.error('Error searching recipes:', error)
        return [];
    }
}

export const getRecipeById = async (id)=>{
    try{
        const response = await recipeApi.get(`/lookup.php?i=${id}`);
        return response.data.meals[0] || null;
    }catch(err){
        console.error('Error fetching recipe by ID:', err);
        return null;
    }
}
export default recipeApi;