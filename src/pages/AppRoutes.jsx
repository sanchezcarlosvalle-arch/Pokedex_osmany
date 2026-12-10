import { Routes, Route } from 'react-router';
import MainShell from './MainShell';
import ExplorePage from './ExplorePage';
import FavoritesPage from './FavoritesPage';
import InfoPage from './InfoPage';
import PokemonDetailPage from './PokemonDetailPage';

const AppRoutes = () => {
  return (
    <Routes>
      <Route element={<MainShell />}>
        <Route index element={<ExplorePage />} />
        <Route path="/favoritos" element={<FavoritesPage />} />
        <Route path="/acerca" element={<InfoPage />} />
        <Route path="/pokemon/:id" element={<PokemonDetailPage />} />
        <Route path="*" element={<ExplorePage />} />
      </Route>
    </Routes>
  );
};

export default AppRoutes;
