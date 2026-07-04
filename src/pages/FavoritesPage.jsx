import React, { useState, useEffect } from 'react';
import { getFavorites, removeFavorites } from '../services/favoriteServices';
import { getRecipeById } from '../services/recipeService';
import RecipeCard from '../components/RecipeCard';
import LoadingSpinner from '../components/LoadingSpinner';
import ErrorComponent from '../components/ErrorComponent';
import { Container, Grid, Typography, Button, Box, Paper } from '@mui/material';

const FavoritesPage = () => {
  const [favoriteRecipes, setFavoriteRecipes] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchAndProcessFavorites = async () => {
      try {
        const favorites = await getFavorites();
        const detailedRecipes = await Promise.all(
          favorites.map(async (favorite) => {
            const recipe = await getRecipeById(favorite.recipeId);
            return recipe ? { ...recipe, notes: favorite.notes || '' } : null;
          })
        );

        setFavoriteRecipes(detailedRecipes.filter(Boolean));
      } catch (err) {
        setError(err.message || 'Unable to load favorites.');
      } finally {
        setLoading(false);
      }
    };

    fetchAndProcessFavorites();
  }, []);

  const handleRemoveFavorite = async (recipeId) => {
    try {
      await removeFavorites(recipeId);
      setFavoriteRecipes((prev) => prev.filter((recipe) => recipe.idMeal !== recipeId));
    } catch (err) {
      setError(err.message || 'Unable to remove favorite.');
    }
  };

  if (loading) return <LoadingSpinner />;
  if (error) return <ErrorComponent message={error} />;

  return (
    <Container sx={{ py: 4 }}>
      <Typography variant="h3" component="h1" align="center" gutterBottom>
        My Favorite Recipes
      </Typography>

      {favoriteRecipes.length === 0 ? (
        <Typography variant="body1" align="center" sx={{ mt: 4 }}>
          You haven't saved any favorite recipes yet. Start exploring!
        </Typography>
      ) : (
        <Grid container spacing={4} sx={{ mt: 4 }}>
          {favoriteRecipes.map((recipe) => (
            <Grid item key={recipe.idMeal} xs={12} sm={6} md={4} lg={3}>
              <Box sx={{ display: 'flex', flexDirection: 'column', height: '100%' }}>
                <Box sx={{ flexGrow: 1 }}>
                  <RecipeCard recipe={recipe} />
                </Box>

                <Paper
                  variant="outlined"
                  sx={{
                    p: 2,
                    mt: -1,
                    borderTopLeftRadius: 0,
                    borderTopRightRadius: 0,
                    bgcolor: 'background.default',
                  }}
                >
                  <Typography variant="subtitle2" sx={{ fontWeight: 'bold', mb: 1 }}>
                    My Notes:
                  </Typography>

                  {recipe.notes ? (
                    <Typography variant="body2" sx={{ fontStyle: 'italic', whiteSpace: 'pre-wrap' }}>
                      {recipe.notes}
                    </Typography>
                  ) : (
                    <Typography variant="body2" color="text.secondary" sx={{ fontStyle: 'italic' }}>
                      No notes yet. Add one!
                    </Typography>
                  )}
                </Paper>

                <Button
                  color="error"
                  variant="outlined"
                  sx={{ mt: 2 }}
                  onClick={() => handleRemoveFavorite(recipe.idMeal)}
                >
                  Remove
                </Button>
              </Box>
            </Grid>
          ))}
        </Grid>
      )}
    </Container>
  );
};

export default FavoritesPage;
