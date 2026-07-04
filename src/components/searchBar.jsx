// src/components/SearchBar.jsx

import React from 'react';

// --- HIGHLIGHT: Import MUI components for form layout, input, and button ---
import { Box, TextField, Button } from '@mui/material';

/**
 * SearchBar component refactored with Material-UI.
 *
 * @param {object} props - The component's props.
 * @param {string} props.query - The current value of the search input.
 * @param {function} props.setQuery - The function to update the search query state.
 * @param {function} props.handleSearch - The function to execute when the form is submitted.
 * @returns {React.ReactElement} A search form built with MUI components.
 */
const SearchBar = ({ query, setQuery, handleSearch }) => {
  return (
    // Box is MUI's general-purpose layout component. It's like a div with direct
    // access to theme properties and the `sx` prop for styling.
    // We set `component="form"` to ensure it has the correct semantic meaning and behavior.
    <Box
      component="form"
      onSubmit={handleSearch}
      sx={{
        display: 'flex',       // Use flexbox for alignment
        alignItems: 'center',  // Vertically center the items
        gap: 2,                // Add a gap between the text field and the button (1 unit = 8px)
        marginBottom: 4,       // Add some space below the search bar
      }}
    >
      {/* TextField is MUI's powerful input component. */}
      <TextField
        // `variant="outlined"` is the standard modern text field style.
        variant="outlined"
        // `label` provides a floating label that's great for UX and accessibility.
        label="Search for a recipe..."
        // `fullWidth` makes the text field take up the available horizontal space.
        fullWidth
        // The value and onChange props work just like they did with the regular <input>.
        value={query}
        onChange={(e) => setQuery(e.target.value)}
      />

      {/* Button is MUI's versatile button component. */}
      <Button
        // `type="submit"` ensures it triggers the form's onSubmit handler.
        type="submit"
        // `variant="contained"` gives it a solid background color.
        variant="contained"
        // `color="primary"` uses the primary color defined in our theme.
        color="primary"
        // The `sx` prop allows for quick, inline style overrides.
        // We set a specific height to match the text field.
        sx={{ height: '56px', padding: '0 30px' }}
      >
        Search
      </Button>
    </Box>
  );
};

export default SearchBar;