import { useEffect, useRef, useState } from 'react';
import { Link, useParams } from 'react-router';
import {
  FiArrowLeft,
  FiArrowRight,
  FiHeart,
  FiSearch,
  FiStar,
  FiVolume2,
} from 'react-icons/fi';
import LoadingSpinner from '../components/LoadingSpinner';
import { usePokedex } from '../context/PokedexContext';
import {
  STAT_CONFIG,
  capitalizeSlug,
  formatCatalogNumber,
  getTypeMeta,
  resolvePokemonImage,
} from '../utils/pokemonHelpers';

const PokemonDetailPage = () => {
  const { id } = useParams();
  const { apiClient, isFavorite, toggleFavorite } = usePokedex();
  const [showShiny, setShowShiny] = useState(false);
  const [activeTab, setActiveTab] = useState('stats');
  const [moveQuery, setMoveQuery] = useState('');
  const soundRef = useRef(null);

  const normalizedId = String(id ?? '').trim().toLowerCase();
  const [profileState, setProfileState] = useState({
    loadedId: '',
    pokemon: null,
    lore: null,
    errorMessage: null,
  });

  const loading = profileState.loadedId !== normalizedId;

  useEffect(() => {
    let active = true;

    apiClient
      .getFullPokemonProfile(normalizedId)
      .then(({ pokemon, lore }) => {
        if (active) {
          setProfileState({ loadedId: normalizedId, pokemon, lore, errorMessage: null });
          setActiveTab('stats');
          setMoveQuery('');
          setShowShiny(false);
        }
      })
      .catch(() => {
        if (active) {
          setProfileState({
            loadedId: normalizedId,
            pokemon: null,
            lore: null,
            errorMessage: `No se encontró ningún registro para "${id}". Intenta con otro nombre o ID.`,
          });
        }
      });

    return () => {
      active = false;
    };
  }, [id, normalizedId, apiClient]);

  const pokemon = profileState.pokemon;
  const lore = profileState.lore;

  if (loading) {
    return (
      <section className="mx-auto max-w-5xl px-4 py-12 sm:px-6 lg:px-8">
        <LoadingSpinner message={`Cargando ficha #${id}...`} />
      </section>
    );
  }

  if (profileState.errorMessage || !pokemon) {
    return (
      <section className="mx-auto max-w-2xl px-4 py-14 sm:px-6">
        <div className="rounded-2xl border border-line bg-surface p-8 text-center shadow-xs">
          <h1 className="text-xl font-bold text-ink-primary">
            {profileState.errorMessage || 'Pokémon no encontrado'}
          </h1>
          <Link
            to="/"
            className="mt-5 inline-flex items-center gap-2 rounded-full bg-crimson px-5 py-2.5 text-xs font-semibold text-white hover:bg-crimson-dark"
          >
            <FiArrowLeft size={14} />
            <span>Regresar al listado</span>
          </Link>
        </div>
      </section>
    );
  }

  const saved = isFavorite(pokemon.id);
  const artworkSrc = resolvePokemonImage(pokemon, { isShiny: showShiny });
  const typeKeys = pokemon.types?.map((t) => t?.type?.name).filter(Boolean) ?? [];
  const mainType = getTypeMeta(typeKeys[0]);
  const statList = pokemon.stats ?? [];
  const statSum = statList.reduce((acc, s) => acc + (s?.base_stat ?? 0), 0);
  const statAvg = statList.length ? Math.round(statSum / statList.length) : 0;
  const audioSrc = pokemon.cries?.latest || pokemon.cries?.legacy || '';

  const miniSprites = [
    { caption: 'Frontal', src: pokemon.sprites?.front_default },
    { caption: 'Posterior', src: pokemon.sprites?.back_default },
    { caption: 'Shiny Frontal', src: pokemon.sprites?.front_shiny },
    { caption: 'Shiny Posterior', src: pokemon.sprites?.back_shiny },
  ].filter((item) => Boolean(item.src));

  const abilityList = pokemon.abilities ?? [];
  const allMoves = pokemon.moves ?? [];
  const cleanedMoveQuery = moveQuery.trim().toLowerCase();
  const visibleMoves = cleanedMoveQuery
    ? allMoves.filter((m) => m.move?.name?.toLowerCase().includes(cleanedMoveQuery))
    : allMoves.slice(0, 36);

  const handlePlaySound = () => {
    if (!audioSrc) return;
    if (soundRef.current) {
      soundRef.current.pause();
    }
    const player = new Audio(audioSrc);
    player.volume = 0.35;
    soundRef.current = player;
    player.play().catch(() => {
      // Ignorar bloqueo de reproducción automática del navegador.
    });
  };

  const previousId = pokemon.id > 1 ? pokemon.id - 1 : null;
  const followingId = pokemon.id + 1;

  const tabs = [
    { id: 'stats', label: 'Resumen y Estadísticas' },
    { id: 'abilities', label: 'Habilidades y Sprites' },
    { id: 'moves', label: `Movimientos (${allMoves.length})` },
  ];

  return (
    <section className="mx-auto max-w-5xl px-4 py-7 sm:px-6 lg:px-8">
      {/* Navegación superior */}
      <div className="mb-5 flex flex-wrap items-center justify-between gap-3">
        <Link
          to="/"
          className="inline-flex items-center gap-1.5 rounded-xl border border-line bg-surface px-3.5 py-2 text-xs font-semibold text-ink-secondary shadow-xs transition-colors hover:border-crimson/40 hover:text-crimson"
        >
          <FiArrowLeft size={14} />
          <span>Volver al explorador</span>
        </Link>

        <div className="flex items-center gap-1.5">
          {previousId ? (
            <Link
              to={`/pokemon/${previousId}`}
              className="inline-flex items-center gap-1 rounded-xl border border-line bg-surface px-3 py-2 font-mono text-xs font-semibold text-ink-secondary hover:border-crimson/40 hover:text-crimson"
            >
              <FiArrowLeft size={13} />
              <span>{formatCatalogNumber(previousId)}</span>
            </Link>
          ) : (
            <span className="inline-flex items-center gap-1 rounded-xl border border-line-soft bg-surface-alt px-3 py-2 font-mono text-xs text-ink-muted/40">
              <FiArrowLeft size={13} />
              <span>#0000</span>
            </span>
          )}

          <Link
            to={`/pokemon/${followingId}`}
            className="inline-flex items-center gap-1 rounded-xl border border-line bg-surface px-3 py-2 font-mono text-xs font-semibold text-ink-secondary hover:border-crimson/40 hover:text-crimson"
          >
            <span>{formatCatalogNumber(followingId)}</span>
            <FiArrowRight size={13} />
          </Link>
        </div>
      </div>

      {/* Hero Banner horizontal */}
      <article className="overflow-hidden rounded-3xl border border-line bg-surface shadow-sm">
        <div
          className={`flex flex-col items-center gap-6 bg-gradient-to-br ${mainType.stage} p-6 sm:p-8 md:flex-row md:items-center`}
        >
          <div className="relative flex shrink-0 flex-col items-center">
            <img
              src={artworkSrc}
              alt={capitalizeSlug(pokemon.name)}
              className="size-48 object-contain drop-shadow-md sm:size-56"
            />
            <div className="mt-3 flex items-center gap-2">
              <button
                type="button"
                onClick={() => setShowShiny((prev) => !prev)}
                aria-pressed={showShiny}
                className={`inline-flex items-center gap-1.5 rounded-full border px-3 py-1 text-xs font-semibold shadow-xs transition-colors cursor-pointer ${
                  showShiny
                    ? 'border-amber-400 bg-amber-400 text-ink-primary'
                    : 'border-line bg-surface text-ink-secondary hover:border-amber-300'
                }`}
              >
                <FiStar size={12} className={showShiny ? 'fill-current' : ''} />
                <span>{showShiny ? 'Shiny activo' : 'Ver Shiny'}</span>
              </button>
              {audioSrc && (
                <button
                  type="button"
                  onClick={handlePlaySound}
                  title="Escuchar grito"
                  aria-label="Reproducir sonido del Pokémon"
                  className="inline-flex items-center gap-1 rounded-full border border-line bg-surface px-3 py-1 text-xs font-semibold text-ink-secondary shadow-xs transition-colors hover:border-crimson/40 hover:text-crimson cursor-pointer"
                >
                  <FiVolume2 size={13} />
                  <span>Sonido</span>
                </button>
              )}
            </div>
          </div>

          <div className="flex-1 text-center md:text-left">
            <div className="flex flex-wrap items-center justify-center gap-2 md:justify-between">
              <div className="flex flex-wrap items-center justify-center gap-2 md:justify-start">
                <span className="rounded-full bg-surface/90 px-3 py-0.5 font-mono text-xs font-bold text-ink-primary shadow-xs">
                  {formatCatalogNumber(pokemon.id)}
                </span>
                {lore?.category && (
                  <span className="text-xs font-semibold text-ink-secondary">{lore.category}</span>
                )}
              </div>

              <button
                type="button"
                onClick={() => toggleFavorite(pokemon.id)}
                className={`inline-flex items-center gap-1.5 rounded-full border px-4 py-1.5 text-xs font-bold shadow-xs transition-colors cursor-pointer ${
                  saved
                    ? 'border-crimson bg-crimson text-white hover:bg-crimson-dark'
                    : 'border-line bg-surface text-ink-primary hover:border-crimson/40 hover:text-crimson'
                }`}
              >
                <FiHeart size={13} className={saved ? 'fill-current' : ''} />
                <span>{saved ? 'Guardado en Favoritos' : 'Guardar Favorito'}</span>
              </button>
            </div>

            <h1 className="mt-3 text-3xl font-extrabold tracking-tight text-ink-primary sm:text-4xl">
              {capitalizeSlug(pokemon.name)}
            </h1>

            <div className="mt-3 flex flex-wrap items-center justify-center gap-1.5 md:justify-start">
              {typeKeys.map((typeKey) => {
                const meta = getTypeMeta(typeKey);
                return (
                  <span
                    key={typeKey}
                    className={`rounded-full border px-3 py-0.5 text-xs font-semibold ${meta.badge}`}
                  >
                    {meta.label}
                  </span>
                );
              })}
              {(lore?.isLegendary || lore?.isMythical) && (
                <span className="rounded-full border border-amber-300 bg-amber-50 px-3 py-0.5 text-xs font-bold text-amber-800">
                  {lore.isMythical ? 'Singular' : 'Legendario'}
                </span>
              )}
            </div>

            <div className="mt-5 grid grid-cols-3 gap-2.5">
              <div className="rounded-xl border border-white/70 bg-surface/80 p-2.5 text-center backdrop-blur-xs">
                <span className="block text-[11px] font-medium text-ink-muted">Altura</span>
                <span className="font-mono text-sm font-bold text-ink-primary">
                  {((pokemon.height ?? 0) / 10).toFixed(1)} m
                </span>
              </div>
              <div className="rounded-xl border border-white/70 bg-surface/80 p-2.5 text-center backdrop-blur-xs">
                <span className="block text-[11px] font-medium text-ink-muted">Peso</span>
                <span className="font-mono text-sm font-bold text-ink-primary">
                  {((pokemon.weight ?? 0) / 10).toFixed(1)} kg
                </span>
              </div>
              <div className="rounded-xl border border-white/70 bg-surface/80 p-2.5 text-center backdrop-blur-xs">
                <span className="block text-[11px] font-medium text-ink-muted">Exp. Base</span>
                <span className="font-mono text-sm font-bold text-ink-primary">
                  {pokemon.base_experience ?? '—'} XP
                </span>
              </div>
            </div>
          </div>
        </div>

        {/* Pestañas interactivas */}
        <div
          className="flex flex-wrap gap-1 border-b border-line bg-surface-alt px-4 pt-3 sm:px-8"
          role="tablist"
        >
          {tabs.map((tab) => {
            const isCurrent = activeTab === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                role="tab"
                aria-selected={isCurrent}
                onClick={() => setActiveTab(tab.id)}
                className={`rounded-t-xl px-4 py-2.5 text-xs font-bold transition-colors cursor-pointer ${
                  isCurrent
                    ? 'border-t border-x border-line bg-surface text-crimson -mb-px'
                    : 'text-ink-muted hover:text-ink-primary'
                }`}
              >
                {tab.label}
              </button>
            );
          })}
        </div>

        {/* Contenido de la pestaña activa */}
        <div className="p-6 sm:p-8">
          {activeTab === 'stats' && (
            <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
              <div className="lg:col-span-5">
                <h2 className="text-xs font-bold tracking-wider text-ink-muted uppercase">
                  Descripción Pokédex
                </h2>
                <p className="mt-2.5 rounded-2xl border border-line-soft bg-surface-alt p-4 text-sm leading-relaxed text-ink-secondary">
                  {lore?.description || 'Sin descripción disponible en español para esta especie.'}
                </p>

                <div className="mt-4 grid grid-cols-2 gap-3">
                  <div className="rounded-xl border border-line-soft bg-surface-alt p-3.5">
                    <span className="block text-[11px] font-medium text-ink-muted">
                      Total de Stats
                    </span>
                    <span className="mt-0.5 block font-mono text-xl font-extrabold text-ink-primary">
                      {statSum}
                    </span>
                  </div>
                  <div className="rounded-xl border border-line-soft bg-surface-alt p-3.5">
                    <span className="block text-[11px] font-medium text-ink-muted">
                      Promedio Base
                    </span>
                    <span className="mt-0.5 block font-mono text-xl font-extrabold text-crimson">
                      {statAvg}
                    </span>
                  </div>
                </div>
              </div>

              <div className="lg:col-span-7">
                <h2 className="text-xs font-bold tracking-wider text-ink-muted uppercase">
                  Desglose de Estadísticas Base
                </h2>
                <div className="mt-3.5 space-y-3">
                  {statList.map((entry) => {
                    const statKey = entry.stat?.name;
                    const meta = STAT_CONFIG[statKey] ?? {
                      label: statKey?.toUpperCase() ?? 'STAT',
                      fullName: statKey ?? '',
                      bar: 'bg-crimson',
                    };
                    const baseVal = entry.base_stat ?? 0;
                    const widthPct = Math.min(100, Math.round((baseVal / 255) * 100));

                    return (
                      <div key={statKey} className="grid grid-cols-12 items-center gap-3">
                        <span
                          title={meta.fullName}
                          className="col-span-3 text-xs font-semibold text-ink-secondary sm:col-span-3"
                        >
                          {meta.fullName}
                        </span>
                        <span className="col-span-2 text-right font-mono text-xs font-bold text-ink-primary">
                          {baseVal}
                        </span>
                        <div className="col-span-7 h-2.5 overflow-hidden rounded-full bg-line-soft">
                          <div
                            className={`h-full rounded-full transition-all duration-300 ${meta.bar}`}
                            style={{ width: `${widthPct}%` }}
                          />
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>
            </div>
          )}

          {activeTab === 'abilities' && (
            <div className="space-y-7">
              <div>
                <h2 className="text-xs font-bold tracking-wider text-ink-muted uppercase">
                  Habilidades Disponibles
                </h2>
                <div className="mt-3 grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3">
                  {abilityList.map((entry) => (
                    <div
                      key={entry.ability?.name}
                      className={`rounded-xl border p-4 ${
                        entry.is_hidden
                          ? 'border-crimson-border bg-crimson-soft/60'
                          : 'border-line bg-surface-alt'
                      }`}
                    >
                      <div className="flex items-center justify-between gap-2">
                        <span className="text-sm font-bold text-ink-primary">
                          {capitalizeSlug(entry.ability?.name)}
                        </span>
                        {entry.is_hidden && (
                          <span className="rounded-full bg-crimson px-2 py-0.5 font-mono text-[10px] font-bold text-white uppercase">
                            Oculta
                          </span>
                        )}
                      </div>
                      <p className="mt-1 font-mono text-[11px] text-ink-muted">
                        Ranura #{entry.slot}
                      </p>
                    </div>
                  ))}
                </div>
              </div>

              {miniSprites.length > 0 && (
                <div>
                  <h2 className="text-xs font-bold tracking-wider text-ink-muted uppercase">
                    Galería de Sprites
                  </h2>
                  <div className="mt-3 grid grid-cols-2 gap-3 sm:grid-cols-4">
                    {miniSprites.map((sprite) => (
                      <div
                        key={sprite.caption}
                        className="flex flex-col items-center rounded-2xl border border-line bg-surface-alt p-4"
                      >
                        <img
                          src={sprite.src}
                          alt={`${pokemon.name} ${sprite.caption}`}
                          className="size-20 object-contain"
                        />
                        <span className="mt-2 text-xs font-semibold text-ink-secondary">
                          {sprite.caption}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </div>
          )}

          {activeTab === 'moves' && (
            <div>
              <div className="mb-4 flex flex-col justify-between gap-3 sm:flex-row sm:items-center">
                <p className="text-xs text-ink-muted">
                  Mostrando {visibleMoves.length} de {allMoves.length} movimientos aprendibles.
                </p>
                <div className="relative w-full sm:w-64">
                  <FiSearch
                    size={13}
                    className="pointer-events-none absolute top-1/2 left-3 -translate-y-1/2 text-ink-muted"
                  />
                  <input
                    type="search"
                    value={moveQuery}
                    onChange={(e) => setMoveQuery(e.target.value)}
                    placeholder="Buscar movimiento..."
                    aria-label="Filtrar movimientos"
                    className="w-full rounded-xl border border-line bg-surface-alt py-1.5 pr-3 pl-8 text-xs text-ink-primary placeholder:text-ink-muted focus:border-crimson focus:bg-surface focus:outline-none"
                  />
                </div>
              </div>

              {visibleMoves.length === 0 ? (
                <p className="rounded-xl border border-line-soft bg-surface-alt p-6 text-center text-xs text-ink-muted">
                  No se encontraron movimientos con &ldquo;{moveQuery}&rdquo;.
                </p>
              ) : (
                <div className="grid grid-cols-2 gap-2 sm:grid-cols-3 md:grid-cols-4">
                  {visibleMoves.map((entry) => (
                    <span
                      key={entry.move?.name}
                      className="rounded-xl border border-line-soft bg-surface-alt px-3 py-2 text-xs font-semibold text-ink-secondary"
                    >
                      {capitalizeSlug(entry.move?.name)}
                    </span>
                  ))}
                </div>
              )}
            </div>
          )}
        </div>
      </article>
    </section>
  );
};

export default PokemonDetailPage;
