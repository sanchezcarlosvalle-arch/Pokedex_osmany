import { useEffect, useMemo, useState } from 'react';
import { FiFilter, FiGrid, FiList, FiX } from 'react-icons/fi';
import LoadingSpinner from '../components/LoadingSpinner';
import PaginationBar from '../components/PaginationBar';
import PokemonTile from '../components/Cards/PokemonTile';
import PokemonRow from '../components/Cards/PokemonRow';
import { usePokedex } from '../context/PokedexContext';
import { getTypeMeta, readBaseStat } from '../utils/pokemonHelpers';

const SORT_OPTIONS = [
  { value: 'id', label: 'Orden: # Pokédex' },
  { value: 'name', label: 'Nombre (A–Z)' },
  { value: 'hp', label: 'Mayor PS' },
  { value: 'attack', label: 'Mayor Ataque' },
  { value: 'speed', label: 'Mayor Velocidad' },
];

const ExplorePage = () => {
  const { apiClient } = usePokedex();
  const [currentPage, setCurrentPage] = useState(1);
  const [pageSize, setPageSize] = useState(20);
  const [quickFilter, setQuickFilter] = useState('');
  const [selectedType, setSelectedType] = useState('all');
  const [sortBy, setSortBy] = useState('id');
  const [viewMode, setViewMode] = useState('cards');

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
          setSelectedType('all');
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

  const availableTypes = useMemo(() => {
    const typeSet = new Set();
    catalogState.records.forEach((item) => {
      item.types?.forEach((t) => {
        if (t?.type?.name) typeSet.add(t.type.name);
      });
    });
    return Array.from(typeSet).sort();
  }, [catalogState.records]);

  const processedRecords = useMemo(() => {
    const term = quickFilter.trim().toLowerCase();

    const filtered = catalogState.records.filter((item) => {
      const matchesText =
        !term || item.name.toLowerCase().includes(term) || String(item.id).includes(term);
      const matchesType =
        selectedType === 'all' ||
        item.types?.some((t) => t?.type?.name === selectedType);
      return matchesText && matchesType;
    });

    const sorted = [...filtered];
    if (sortBy === 'name') {
      sorted.sort((a, b) => a.name.localeCompare(b.name));
    } else if (sortBy === 'hp') {
      sorted.sort((a, b) => readBaseStat(b, 'hp') - readBaseStat(a, 'hp'));
    } else if (sortBy === 'attack') {
      sorted.sort((a, b) => readBaseStat(b, 'attack') - readBaseStat(a, 'attack'));
    } else if (sortBy === 'speed') {
      sorted.sort((a, b) => readBaseStat(b, 'speed') - readBaseStat(a, 'speed'));
    } else {
      sorted.sort((a, b) => a.id - b.id);
    }

    return sorted;
  }, [catalogState.records, quickFilter, selectedType, sortBy]);

  return (
    <section className="mx-auto max-w-6xl px-4 py-7 sm:px-6 lg:px-8">
      {/* Encabezado y controles interactivos */}
      <div className="mb-6 rounded-2xl border border-line bg-surface p-5 shadow-xs">
        <div className="flex flex-col justify-between gap-4 md:flex-row md:items-center">
          <div>
            <div className="flex flex-wrap items-center gap-2.5">
              <h1 className="text-2xl font-extrabold tracking-tight text-ink-primary">
                Explorar Pokédex
              </h1>
              {catalogState.totalCount > 0 && (
                <span className="rounded-full bg-crimson-soft px-2.5 py-0.5 font-mono text-xs font-bold text-crimson">
                  {catalogState.totalCount} especies
                </span>
              )}
            </div>
            <p className="mt-1 text-xs text-ink-muted">
              Filtra por tipo, ordena por estadísticas o cambia entre vista de tarjetas y tabla.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <div className="relative flex-1 sm:w-52 sm:flex-none">
              <FiFilter
                size={13}
                className="pointer-events-none absolute top-1/2 left-3 -translate-y-1/2 text-ink-muted"
              />
              <label htmlFor="page-filter-input" className="sr-only">
                Filtrar resultados de la página
              </label>
              <input
                id="page-filter-input"
                type="text"
                value={quickFilter}
                onChange={(e) => setQuickFilter(e.target.value)}
                placeholder="Filtrar página..."
                className="w-full rounded-xl border border-line bg-surface-alt py-1.5 pr-8 pl-8 text-xs text-ink-primary placeholder:text-ink-muted focus:border-crimson focus:bg-surface focus:outline-none"
              />
              {quickFilter && (
                <button
                  type="button"
                  onClick={() => setQuickFilter('')}
                  aria-label="Limpiar filtro"
                  className="absolute top-1/2 right-2.5 -translate-y-1/2 text-ink-muted hover:text-crimson cursor-pointer"
                >
                  <FiX size={13} />
                </button>
              )}
            </div>

            <select
              aria-label="Ordenar Pokémon"
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value)}
              className="rounded-xl border border-line bg-surface-alt px-3 py-1.5 text-xs font-semibold text-ink-secondary focus:border-crimson focus:outline-none"
            >
              {SORT_OPTIONS.map((opt) => (
                <option key={opt.value} value={opt.value}>
                  {opt.label}
                </option>
              ))}
            </select>

            <div className="inline-flex rounded-xl border border-line bg-surface-alt p-0.5">
              <button
                type="button"
                onClick={() => setViewMode('cards')}
                aria-label="Vista en tarjetas"
                aria-pressed={viewMode === 'cards'}
                className={`flex items-center gap-1 rounded-lg px-2.5 py-1 text-xs font-semibold transition-colors cursor-pointer ${
                  viewMode === 'cards'
                    ? 'bg-crimson text-white shadow-xs'
                    : 'text-ink-muted hover:text-ink-primary'
                }`}
              >
                <FiGrid size={13} />
                <span className="hidden sm:inline">Tarjetas</span>
              </button>
              <button
                type="button"
                onClick={() => setViewMode('list')}
                aria-label="Vista en tabla"
                aria-pressed={viewMode === 'list'}
                className={`flex items-center gap-1 rounded-lg px-2.5 py-1 text-xs font-semibold transition-colors cursor-pointer ${
                  viewMode === 'list'
                    ? 'bg-crimson text-white shadow-xs'
                    : 'text-ink-muted hover:text-ink-primary'
                }`}
              >
                <FiList size={13} />
                <span className="hidden sm:inline">Tabla</span>
              </button>
            </div>
          </div>
        </div>

        {/* Chips interactivos de filtro por tipo */}
        {!loading && availableTypes.length > 0 && (
          <div className="mt-4 flex flex-wrap items-center gap-1.5 border-t border-line-soft pt-3.5">
            <button
              type="button"
              onClick={() => setSelectedType('all')}
              className={`rounded-full px-3 py-1 text-[11px] font-bold transition-colors cursor-pointer ${
                selectedType === 'all'
                  ? 'bg-ink-primary text-white'
                  : 'bg-surface-alt text-ink-secondary hover:bg-line-soft'
              }`}
            >
              Todos ({catalogState.records.length})
            </button>
            {availableTypes.map((typeKey) => {
              const meta = getTypeMeta(typeKey);
              const isSelected = selectedType === typeKey;
              return (
                <button
                  key={typeKey}
                  type="button"
                  onClick={() => setSelectedType(isSelected ? 'all' : typeKey)}
                  className={`rounded-full border px-3 py-1 text-[11px] font-semibold transition-all cursor-pointer ${
                    isSelected
                      ? 'border-crimson bg-crimson text-white shadow-xs'
                      : `${meta.badge} opacity-85 hover:opacity-100`
                  }`}
                >
                  {meta.label}
                </button>
              );
            })}
          </div>
        )}
      </div>

      {loading ? (
        <LoadingSpinner message="Consultando PokéAPI..." />
      ) : catalogState.errorMessage ? (
        <div className="rounded-2xl border border-crimson-border bg-crimson-soft p-6 text-center text-sm font-medium text-crimson-dark">
          {catalogState.errorMessage}
        </div>
      ) : (
        <>
          {processedRecords.length === 0 ? (
            <div className="rounded-2xl border border-line bg-surface p-10 text-center text-sm text-ink-muted">
              No hay coincidencias con los filtros actuales. Puedes limpiar el filtro o usar el
              buscador lateral para consultar cualquier Pokémon en PokéAPI.
            </div>
          ) : viewMode === 'cards' ? (
            <div className="grid grid-cols-1 gap-4 md:grid-cols-2 xl:grid-cols-3">
              {processedRecords.map((item) => (
                <PokemonTile key={item.id} entry={item} />
              ))}
            </div>
          ) : (
            <div className="overflow-x-auto rounded-2xl border border-line bg-surface shadow-xs">
              <table className="w-full text-left text-sm">
                <thead className="border-b border-line bg-surface-alt text-[11px] font-bold tracking-wider text-ink-muted uppercase">
                  <tr>
                    <th className="py-3 pr-3 pl-4">#</th>
                    <th className="px-3 py-3">Pokémon</th>
                    <th className="px-3 py-3">Tipos</th>
                    <th className="hidden px-3 py-3 text-center sm:table-cell">PS</th>
                    <th className="hidden px-3 py-3 text-center sm:table-cell">ATQ</th>
                    <th className="hidden px-3 py-3 text-center md:table-cell">DEF</th>
                    <th className="hidden px-3 py-3 text-center md:table-cell">VEL</th>
                    <th className="py-3 pr-4 pl-3 text-right">Acciones</th>
                  </tr>
                </thead>
                <tbody>
                  {processedRecords.map((item) => (
                    <PokemonRow key={item.id} entry={item} />
                  ))}
                </tbody>
              </table>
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
