import React, { createContext, useState } from 'react';

export const FavoriteContext = createContext();

export const FavoriteProvider = ({ children }) => {
  const [favorites, setFavorites] = useState([]);

  const toggleFavorite = (game) => {
    const isExist = favorites.find(fav => fav.id === game.id);
    if (isExist) {
      setFavorites(favorites.filter(fav => fav.id !== game.id));
    } else {
      setFavorites([...favorites, game]);
    }
  };

  const isFavorite = (gameId) => favorites.some(fav => fav.id === gameId);

  return (
    <FavoriteContext.Provider value={{ favorites, toggleFavorite, isFavorite }}>
      {children}
    </FavoriteContext.Provider>
  );
};