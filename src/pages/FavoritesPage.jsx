import { useEffect, useState } from 'react';
import { Link } from 'react-router';
import { FiHeart, FiTrash2 } from 'react-icons/fi';
import LoadingSpinner from '../components/LoadingSpinner';
import PokemonTile from '../components/Cards/PokemonTile';
import { usePokedex } from '../context/PokedexContext';

const FavoritesPage = () => {
  const { apiClient, favoriteIds, clearFavorites } = usePokedex();
  const idsSignature = favoriteIds.join(',');

  const [favState, setFavState] = useState({
    signature: '',
    records: [],
    errorMessage: null,
  });

  const loading = Boolean(favoriteIds.length) && favState.signature !== idsSignature;

  useEffect(() => {
    if (!favoriteIds.length) return;

    let active = true;

    apiClient
      .getBatchByIds(favoriteIds)
      .then((records) => {
        if (active) {
          setFavState({ signature: idsSignature, records, errorMessage: null });
        }
      })
      .catch((err) => {
        if (active) {
          setFavState({
            signature: idsSignature,
            records: [],
            errorMessage: err?.message || 'No se pudieron cargar tus favoritos.',
          });
        }
      });

    return () => {
      active = false;
    };
  }, [favoriteIds, idsSignature, apiClient]);

  const savedPokemon = favoriteIds.length ? favState.records : [];

  return (
    <section className="mx-auto max-w-7xl px-4 py-7 sm:px-6">
      <div className="mb-6 flex flex-wrap items-center justify-between gap-4 rounded-2xl border border-line bg-surface p-5 shadow-xs">
        <div>
          <div className="flex items-center gap-2.5">
            <h1 className="text-2xl font-extrabold tracking-tight text-ink-primary">
              Mis Favoritos
            </h1>
            <span className="rounded-full bg-crimson-soft px-2.5 py-0.5 font-mono text-xs font-semibold text-crimson">
              {favoriteIds.length} guardados
            </span>
          </div>
          <p className="mt-1 text-xs text-ink-muted">
            Almacenados en el navegador mediante localStorage.
          </p>
        </div>

        {favoriteIds.length > 0 && (
          <button
            type="button"
            onClick={clearFavorites}
            className="inline-flex items-center gap-1.5 rounded-full border border-line px-3.5 py-1.5 text-xs font-semibold text-ink-secondary transition-colors hover:border-crimson-border hover:bg-crimson-soft hover:text-crimson cursor-pointer"
          >
            <FiTrash2 size={13} />
            <span>Vaciar lista</span>
          </button>
        )}
      </div>

      {loading ? (
        <LoadingSpinner message="Cargando favoritos..." />
      ) : favState.errorMessage ? (
        <div className="rounded-2xl border border-crimson-border bg-crimson-soft p-6 text-center text-sm font-medium text-crimson-dark">
          {favState.errorMessage}
        </div>
      ) : savedPokemon.length === 0 ? (
        <div className="rounded-2xl border border-line bg-surface p-12 text-center shadow-xs">
          <div className="mx-auto flex size-12 items-center justify-center rounded-full bg-crimson-soft text-crimson">
            <FiHeart size={22} />
          </div>
          <h2 className="mt-4 text-lg font-bold text-ink-primary">
            Aún no tienes Pokémon favoritos
          </h2>
          <p className="mx-auto mt-1.5 max-w-md text-sm text-ink-muted">
            Pulsa el ícono de corazón en cualquier tarjeta o dentro de la ficha de detalle para
            agregarlo a tu lista personal.
          </p>
          <Link
            to="/"
            className="mt-5 inline-flex items-center rounded-full bg-crimson px-5 py-2.5 text-xs font-semibold text-white transition-colors hover:bg-crimson-dark"
          >
            Ir a explorar
          </Link>
        </div>
      ) : (
        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          {savedPokemon.map((item) => (
            <PokemonTile key={item.id} entry={item} />
          ))}
        </div>
      )}
    </section>
  );
};

export default FavoritesPage;
