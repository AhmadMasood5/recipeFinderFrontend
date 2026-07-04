import React, { useEffect } from 'react'
import {searchRecipes} from './services/recipeService';
import HomePage from './pages/HomePage';
import {Routes, Route} from 'react-router-dom'
import RecipePage from './pages/RecipePage'
import LoginPage from './pages/LoginPage';
import RegisterPage from './pages/RegisterPage';
import Navbar from './components/Navbar';
import FavoritesPage from './pages/FavoritesPage';
import ProtectedRoute from './components/ProtectedRoute';
import Footer from './components/Footer';
import { Box } from '@mui/material';
import NotFoundPage from './pages/NotFoundPage';
const App = () => {
  useEffect(()=>{
    const fetchInitialRecipes = async ()=>{
      const recipes = await searchRecipes('Pasta');

      console.log('Fetched recipes:', recipes);
    }

    fetchInitialRecipes();
  },[])

  

    return (
    // --- HIGHLIGHT: Modify the root div to be a flex container ---
    // This Box replaces the top-level `div`.
    // By setting minHeight to '100vh' and using a column-based flex layout,
    // we create a container that ensures the footer can be pushed to the bottom.
    <Box sx={{ display: 'flex', flexDirection: 'column', minHeight: '100vh' }}>
      <Navbar />
      
      {/* The `main` element will now grow to fill available space, pushing the footer down. */}
      <main style={{ flexGrow: 1 }}>
        <Routes>
          {/* All your existing routes remain unchanged */}
          <Route path="/" element={<HomePage />} />
          <Route path="/recipe/:recipeId" element={<RecipePage />} />
          <Route path="/login" element={<LoginPage />} />
          <Route path="/register" element={<RegisterPage />} />
          <Route 
            path="/favorites" 
            element={
              <ProtectedRoute>
                <FavoritesPage />
              </ProtectedRoute>
            } 
          />
          <Route path="*" element={<NotFoundPage />} />
        </Routes>
      </main>

      {/* --- HIGHLIGHT: Add the Footer component at the end --- */}
      {/* It's placed outside of <main> for semantic correctness. */}
      <Footer />
    </Box>
    )
}

export default App