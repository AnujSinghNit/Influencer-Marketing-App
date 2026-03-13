import React, { createContext } from 'react';
import { useFavorites } from '../hooks/useFavorites';

export const FavoritesContext = createContext({
  favorites: new Set(),
  toggleFavorite: () => {},
  isFavorite: () => false,
});

export const FavoritesProvider = ({ children }) => {
  const value = useFavorites();
  return (
    <FavoritesContext.Provider value={value}>
      {children}
    </FavoritesContext.Provider>
  );
};
