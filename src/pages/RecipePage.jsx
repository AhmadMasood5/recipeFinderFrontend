import React, { useEffect, useState, useContext } from 'react';
import { useParams } from 'react-router-dom';
import { getRecipeById } from '../services/recipeService';
import { AuthContext } from '../context/AuthContext';
import { addRecipe } from '../services/favoriteServices';
import { Container, Grid, Box, Typography, Button, Stack, Alert } from '@mui/material';

const RecipePage = () => {
  const { recipeId } = useParams();
  const [recipe, setRecipe] = useState(null);
  const [loading, setLoading] = useState(true);
  const { user } = useContext(AuthContext);
  const [feedback, setFeedback] = useState({ message: '', type: '' });

  useEffect(() => {
    const fetchRecipe = async () => {
      setLoading(true);
      const fetchedRecipe = await getRecipeById(recipeId);
      setRecipe(fetchedRecipe);
      setLoading(false);
    };

    fetchRecipe();
  }, [recipeId]);

  const handleSaveToFavorites = async () => {
    if (!user) {
      setFeedback({ message: 'Please log in to save favorites.', type: 'error' });
      return;
    }

    try {
      await addRecipe(recipeId);
      setFeedback({ message: 'Recipe saved to favorites.', type: 'success' });
    } catch (err) {
      setFeedback({ message: err.message || 'Could not save recipe.', type: 'error' });
    }
  };

  if (loading) return <Typography>Loading recipe...</Typography>;
  if (!recipe) return <Typography>Recipe not found.</Typography>;

  const getIngredients = () => {
    const ingredients = [];
    for (let i = 1; i <= 20; i++) {
      if (recipe[`strIngredient${i}`]) {
        ingredients.push(`${recipe[`strIngredient${i}`]} - ${recipe[`strMeasure${i}`]}`);
      }
    }
    return ingredients;
  };

  return (
    <Container sx={{ py: 4 }}>
      <Grid container spacing={4} alignItems="flex-start">
        <Grid item xs={12} md={5}>
          <Box
            component="img"
            src={recipe.strMealThumb}
            alt={recipe.strMeal}
            sx={{
              width: '100%',
              borderRadius: 2,
              boxShadow: 3,
            }}
          />
        </Grid>

        <Grid item xs={12} md={7}>
          <Stack spacing={2}>
            <Typography variant="h3" component="h1">
              {recipe.strMeal}
            </Typography>
            <Typography variant="subtitle1" color="text.secondary">
              Category: {recipe.strCategory} | Area: {recipe.strArea}
            </Typography>

            {user && (
              <Button variant="contained" onClick={handleSaveToFavorites} sx={{ alignSelf: 'flex-start' }}>
                Save to Favorites
              </Button>
            )}

            {feedback.message && <Alert severity={feedback.type}>{feedback.message}</Alert>}

            <Box>
              <Typography variant="h5" component="h2" gutterBottom>
                Ingredients
              </Typography>
              {getIngredients().map((ing, index) => (
                <Typography key={index} variant="body1" component="p">
                  - {ing}
                </Typography>
              ))}
            </Box>

            <Box>
              <Typography variant="h5" component="h2" gutterBottom>
                Instructions
              </Typography>
              <Typography variant="body1" sx={{ whiteSpace: 'pre-wrap' }}>
                {recipe.strInstructions}
              </Typography>
            </Box>
          </Stack>
        </Grid>
      </Grid>
    </Container>
  );
};

export default RecipePage;