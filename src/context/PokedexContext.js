import { createContext, useContext } from 'react';

export const PokedexContext = createContext(null);

export function usePokedex() {
  const context = useContext(PokedexContext);
  if (!context) {
    throw new Error('usePokedex debe utilizarse dentro de un PokedexProvider');
  }
  return context;
}
