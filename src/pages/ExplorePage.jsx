import { useEffect, useState } from 'react';
import { FiFilter, FiX } from 'react-icons/fi';
import LoadingSpinner from '../components/LoadingSpinner';
import PaginationBar from '../components/PaginationBar';
import PokemonTile from '../components/Cards/PokemonTile';
import { usePokedex } from '../context/PokedexContext';

const ExplorePage = () => {
  const { apiClient } = usePokedex();
  const [currentPage, setCurrentPage] = useState(1);
  const [pageSize, setPageSize] = useState(20);
  const [quickFilter, setQuickFilter] = useState('');

  const queryKey = `${currentPage}:${pageSize}`;
  const [catalogState, setCatalogState] = useState({
    loadedKey: '',
    records: [],
    totalCount: 0,
    errorMessage: null,
  });

  const loading = catalogState.loadedKey !== queryKey;

  useEffect(() => {
    let active = true;

    apiClient
      .getPokemonPage(currentPage, pageSize)
      .then(({ records, totalCount }) => {
        if (active) {
          setCatalogState({ loadedKey: queryKey, records, totalCount, errorMessage: null });
        }
      })
      .catch((err) => {
        if (active) {
          setCatalogState({
            loadedKey: queryKey,
            records: [],
            totalCount: 0,
            errorMessage: err?.message || 'No se pudo cargar el listado de Pokémon.',
          });
        }
      });

    return () => {
      active = false;
    };
  }, [currentPage, pageSize, queryKey, apiClient]);

  const term = quickFilter.trim().toLowerCase();
  const filteredRecords = term
    ? catalogState.records.filter(
        (item) =>
          item.name.toLowerCase().includes(term) || String(item.id).includes(term),
      )
    : catalogState.records;

  return (
    <section className="mx-auto max-w-7xl px-4 py-7 sm:px-6">
      <div className="mb-6 flex flex-col justify-between gap-4 rounded-2xl border border-line bg-surface p-5 shadow-xs sm:flex-row sm:items-center">
        <div>
          <div className="flex flex-wrap items-center gap-2.5">
            <h1 className="text-2xl font-extrabold tracking-tight text-ink-primary">
              Explorar Pokédex
            </h1>
            {catalogState.totalCount > 0 && (
              <span className="rounded-full bg-crimson-soft px-2.5 py-0.5 font-mono text-xs font-semibold text-crimson">
                {catalogState.totalCount} registros
              </span>
            )}
          </div>
          <p className="mt-1 text-xs text-ink-muted">
            Navega por páginas o filtra rápidamente los resultados visibles.
          </p>
        </div>

        <div className="relative w-full sm:w-72">
          <FiFilter
            size={14}
            className="pointer-events-none absolute top-1/2 left-3.5 -translate-y-1/2 text-ink-muted"
          />
          <label htmlFor="page-filter-input" className="sr-only">
            Filtrar resultados de la página
          </label>
          <input
            id="page-filter-input"
            type="text"
            value={quickFilter}
            onChange={(e) => setQuickFilter(e.target.value)}
            placeholder="Filtrar en esta página..."
            className="w-full rounded-full border border-line bg-surface-alt py-2 pr-9 pl-9 text-sm text-ink-primary placeholder:text-ink-muted focus:border-crimson focus:bg-surface focus:outline-none"
          />
          {quickFilter && (
            <button
              type="button"
              onClick={() => setQuickFilter('')}
              aria-label="Limpiar filtro"
              className="absolute top-1/2 right-3 -translate-y-1/2 text-ink-muted hover:text-crimson cursor-pointer"
            >
              <FiX size={14} />
            </button>
          )}
        </div>
      </div>

      {loading ? (
        <LoadingSpinner message="Consultando PokéAPI..." />
      ) : catalogState.errorMessage ? (
        <div className="rounded-2xl border border-crimson-border bg-crimson-soft p-6 text-center text-sm font-medium text-crimson-dark">
          {catalogState.errorMessage}
        </div>
      ) : (
        <>
          {filteredRecords.length === 0 ? (
            <div className="rounded-2xl border border-line bg-surface p-10 text-center text-sm text-ink-muted">
              No se encontraron coincidencias en esta página. Usa el buscador superior para ir
              directamente a cualquier Pokémon en PokéAPI.
            </div>
          ) : (
            <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
              {filteredRecords.map((item) => (
                <PokemonTile key={item.id} entry={item} />
              ))}
            </div>
          )}

          <PaginationBar
            currentPage={currentPage}
            onSelectPage={setCurrentPage}
            pageSize={pageSize}
            onSelectPageSize={setPageSize}
            totalRecords={catalogState.totalCount}
          />
        </>
      )}
    </section>
  );
};

export default ExplorePage;
