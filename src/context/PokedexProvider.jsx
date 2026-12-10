import { useCallback, useMemo, useState } from 'react';
import PokeApiClient from '../services/pokeApiClient';
import { PokedexContext } from './PokedexContext';

const FAVORITES_KEY = 'pokeatlas_favorites_v1';

function loadSavedFavorites() {
  try {
    const stored = localStorage.getItem(FAVORITES_KEY);
    if (!stored) return [];
    const parsed = JSON.parse(stored);
    return Array.isArray(parsed) ? parsed.filter((item) => Number.isInteger(item)) : [];
  } catch {
    return [];
  }
}

function persistFavorites(list) {
  try {
    localStorage.setItem(FAVORITES_KEY, JSON.stringify(list));
  } catch {
    // Evitar fallos si el navegador bloquea el almacenamiento local.
  }
}

export const PokedexProvider = ({ children }) => {
  const apiClient = useMemo(() => new PokeApiClient(), []);
  const [favoriteIds, setFavoriteIds] = useState(loadSavedFavorites);

  const toggleFavorite = useCallback((id) => {
    const numericId = Number(id);
    if (!Number.isInteger(numericId)) return;

    setFavoriteIds((current) => {
      const updated = current.includes(numericId)
        ? current.filter((item) => item !== numericId)
        : [...current, numericId];
      persistFavorites(updated);
      return updated;
    });
  }, []);

  const clearFavorites = useCallback(() => {
    setFavoriteIds([]);
    persistFavorites([]);
  }, []);

  const isFavorite = useCallback(
    (id) => favoriteIds.includes(Number(id)),
    [favoriteIds],
  );

  const contextValue = useMemo(
    () => ({
      apiClient,
      favoriteIds,
      toggleFavorite,
      clearFavorites,
      isFavorite,
    }),
    [apiClient, favoriteIds, toggleFavorite, clearFavorites, isFavorite],
  );

  return <PokedexContext.Provider value={contextValue}>{children}</PokedexContext.Provider>;
};
