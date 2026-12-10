import { useEffect, useRef, useState } from 'react';
import { Link, useParams } from 'react-router';
import {
  FiArrowLeft,
  FiArrowRight,
  FiHeart,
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
      <section className="mx-auto max-w-5xl px-4 py-12 sm:px-6">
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
  const audioSrc = pokemon.cries?.latest || pokemon.cries?.legacy || '';

  const miniSprites = [
    { caption: 'Frontal', src: pokemon.sprites?.front_default },
    { caption: 'Posterior', src: pokemon.sprites?.back_default },
    { caption: 'Shiny', src: pokemon.sprites?.front_shiny },
    { caption: 'Shiny Post.', src: pokemon.sprites?.back_shiny },
  ].filter((item) => Boolean(item.src));

  const abilityList = pokemon.abilities ?? [];
  const sampleMoves = pokemon.moves?.slice(0, 12) ?? [];
  const extraMovesCount = Math.max(0, (pokemon.moves?.length ?? 0) - sampleMoves.length);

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

  return (
    <section className="mx-auto max-w-5xl px-4 py-7 sm:px-6">
      <div className="mb-5 flex flex-wrap items-center justify-between gap-3">
        <Link
          to="/"
          className="inline-flex items-center gap-1.5 rounded-full border border-line bg-surface px-4 py-1.5 text-xs font-semibold text-ink-secondary shadow-xs transition-colors hover:border-crimson/40 hover:text-crimson"
        >
          <FiArrowLeft size={14} />
          <span>Volver al explorador</span>
        </Link>

        <div className="flex items-center gap-1.5">
          {previousId ? (
            <Link
              to={`/pokemon/${previousId}`}
              className="inline-flex items-center gap-1 rounded-full border border-line bg-surface px-3 py-1.5 font-mono text-xs font-semibold text-ink-secondary hover:border-crimson/40 hover:text-crimson"
            >
              <FiArrowLeft size={13} />
              <span>{formatCatalogNumber(previousId)}</span>
            </Link>
          ) : (
            <span className="inline-flex items-center gap-1 rounded-full border border-line-soft bg-surface-alt px-3 py-1.5 font-mono text-xs text-ink-muted/40">
              <FiArrowLeft size={13} />
              <span>#0000</span>
            </span>
          )}

          <span className="px-2 font-mono text-xs font-bold text-ink-primary">
            {formatCatalogNumber(pokemon.id)}
          </span>

          <Link
            to={`/pokemon/${followingId}`}
            className="inline-flex items-center gap-1 rounded-full border border-line bg-surface px-3 py-1.5 font-mono text-xs font-semibold text-ink-secondary hover:border-crimson/40 hover:text-crimson"
          >
            <span>{formatCatalogNumber(followingId)}</span>
            <FiArrowRight size={13} />
          </Link>
        </div>
      </div>

      <article className="overflow-hidden rounded-3xl border border-line bg-surface shadow-sm">
        <div className="grid grid-cols-1 lg:grid-cols-12">
          {/* Panel visual del Pokémon */}
          <div
            className={`flex flex-col justify-between bg-gradient-to-br ${mainType.stage} p-6 lg:col-span-5 lg:border-r lg:border-line`}
          >
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div>
                <span className="inline-block rounded-full bg-surface/90 px-3 py-0.5 font-mono text-xs font-bold text-ink-primary shadow-xs">
                  {formatCatalogNumber(pokemon.id)}
                </span>
                {lore?.category && (
                  <p className="mt-1.5 text-xs font-medium text-ink-secondary">{lore.category}</p>
                )}
              </div>

              <div className="flex items-center gap-1.5">
                {audioSrc && (
                  <button
                    type="button"
                    onClick={handlePlaySound}
                    title="Escuchar grito"
                    aria-label="Reproducir sonido del Pokémon"
                    className="flex size-8 items-center justify-center rounded-full border border-line bg-surface text-ink-secondary shadow-xs transition-colors hover:border-crimson/40 hover:text-crimson cursor-pointer"
                  >
                    <FiVolume2 size={15} />
                  </button>
                )}
                <button
                  type="button"
                  onClick={() => setShowShiny((prev) => !prev)}
                  aria-pressed={showShiny}
                  className={`inline-flex items-center gap-1.5 rounded-full border px-3 py-1.5 text-xs font-semibold shadow-xs transition-colors cursor-pointer ${
                    showShiny
                      ? 'border-amber-400 bg-amber-400 text-ink-primary'
                      : 'border-line bg-surface text-ink-secondary hover:border-amber-300'
                  }`}
                >
                  <FiStar size={12} className={showShiny ? 'fill-current' : ''} />
                  <span>{showShiny ? 'Shiny' : 'Normal'}</span>
                </button>
              </div>
            </div>

            <div className="my-7 flex items-center justify-center">
              <img
                src={artworkSrc}
                alt={capitalizeSlug(pokemon.name)}
                className="size-56 object-contain drop-shadow-sm sm:size-64"
              />
            </div>

            {miniSprites.length > 0 && (
              <div className="grid grid-cols-4 gap-2">
                {miniSprites.map((sprite) => (
                  <div
                    key={sprite.caption}
                    className="flex flex-col items-center rounded-xl border border-white/70 bg-surface/75 p-2 backdrop-blur-xs"
                  >
                    <img
                      src={sprite.src}
                      alt={`${pokemon.name} ${sprite.caption}`}
                      className="size-11 object-contain"
                    />
                    <span className="mt-0.5 text-[10px] font-medium text-ink-muted">
                      {sprite.caption}
                    </span>
                  </div>
                ))}
              </div>
            )}
          </div>

          {/* Ficha técnica y estadísticas */}
          <div className="flex flex-col justify-between gap-6 p-6 sm:p-8 lg:col-span-7">
            <div>
              <div className="flex flex-wrap items-start justify-between gap-3">
                <div>
                  <h1 className="text-3xl font-extrabold tracking-tight text-ink-primary sm:text-4xl">
                    {capitalizeSlug(pokemon.name)}
                  </h1>
                  <div className="mt-2.5 flex flex-wrap items-center gap-1.5">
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
                      <span className="rounded-full border border-amber-200 bg-amber-50 px-3 py-0.5 text-xs font-semibold text-amber-800">
                        {lore.isMythical ? 'Singular' : 'Legendario'}
                      </span>
                    )}
                  </div>
                </div>

                <button
                  type="button"
                  onClick={() => toggleFavorite(pokemon.id)}
                  className={`inline-flex items-center gap-1.5 rounded-full border px-4 py-2 text-xs font-semibold transition-colors cursor-pointer ${
                    saved
                      ? 'border-crimson bg-crimson text-white hover:bg-crimson-dark'
                      : 'border-line bg-surface text-ink-primary hover:border-crimson/40 hover:text-crimson'
                  }`}
                >
                  <FiHeart size={14} className={saved ? 'fill-current' : ''} />
                  <span>{saved ? 'En Favoritos' : 'Favorito'}</span>
                </button>
              </div>

              {lore?.description && (
                <p className="mt-4 rounded-xl border border-line-soft bg-surface-alt p-3.5 text-sm leading-relaxed text-ink-secondary">
                  {lore.description}
                </p>
              )}

              <div className="mt-5 grid grid-cols-3 gap-3">
                <div className="rounded-xl border border-line-soft bg-surface-alt p-3 text-center">
                  <span className="block text-[11px] font-medium text-ink-muted">Altura</span>
                  <span className="mt-0.5 block font-mono text-sm font-bold text-ink-primary">
                    {((pokemon.height ?? 0) / 10).toFixed(1)} m
                  </span>
                </div>
                <div className="rounded-xl border border-line-soft bg-surface-alt p-3 text-center">
                  <span className="block text-[11px] font-medium text-ink-muted">Peso</span>
                  <span className="mt-0.5 block font-mono text-sm font-bold text-ink-primary">
                    {((pokemon.weight ?? 0) / 10).toFixed(1)} kg
                  </span>
                </div>
                <div className="rounded-xl border border-line-soft bg-surface-alt p-3 text-center">
                  <span className="block text-[11px] font-medium text-ink-muted">Exp. Base</span>
                  <span className="mt-0.5 block font-mono text-sm font-bold text-ink-primary">
                    {pokemon.base_experience ?? '—'} XP
                  </span>
                </div>
              </div>
            </div>

            {/* Habilidades */}
            <div>
              <h2 className="text-xs font-bold tracking-wider text-ink-muted uppercase">
                Habilidades
              </h2>
              <div className="mt-2.5 flex flex-wrap gap-2">
                {abilityList.map((entry) => (
                  <span
                    key={entry.ability?.name}
                    className={`inline-flex items-center gap-1.5 rounded-full border px-3 py-1 text-xs font-semibold ${
                      entry.is_hidden
                        ? 'border-crimson-border bg-crimson-soft text-crimson-dark'
                        : 'border-line bg-surface-alt text-ink-secondary'
                    }`}
                  >
                    <span>{capitalizeSlug(entry.ability?.name)}</span>
                    {entry.is_hidden && (
                      <span className="font-mono text-[10px] uppercase">Oculta</span>
                    )}
                  </span>
                ))}
              </div>
            </div>

            {/* Estadísticas base */}
            <div>
              <div className="flex items-center justify-between">
                <h2 className="text-xs font-bold tracking-wider text-ink-muted uppercase">
                  Estadísticas Base
                </h2>
                <span className="rounded-full bg-surface-alt px-2.5 py-0.5 font-mono text-xs font-bold text-ink-primary">
                  Total: {statSum}
                </span>
              </div>

              <div className="mt-3 space-y-2.5">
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
                        className="col-span-2 font-mono text-xs font-semibold text-ink-muted"
                      >
                        {meta.label}
                      </span>
                      <span className="col-span-2 text-right font-mono text-xs font-bold text-ink-primary">
                        {String(baseVal).padStart(3, '0')}
                      </span>
                      <div className="col-span-8 h-2 overflow-hidden rounded-full bg-line-soft">
                        <div
                          className={`h-full rounded-full ${meta.bar}`}
                          style={{ width: `${widthPct}%` }}
                        />
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>

            {/* Movimientos */}
            {sampleMoves.length > 0 && (
              <div>
                <h2 className="text-xs font-bold tracking-wider text-ink-muted uppercase">
                  Movimientos
                </h2>
                <div className="mt-2.5 flex flex-wrap gap-1.5">
                  {sampleMoves.map((entry) => (
                    <span
                      key={entry.move?.name}
                      className="rounded-lg border border-line-soft bg-surface-alt px-2.5 py-1 text-xs font-medium text-ink-secondary"
                    >
                      {capitalizeSlug(entry.move?.name)}
                    </span>
                  ))}
                  {extraMovesCount > 0 && (
                    <span className="px-2 py-1 font-mono text-xs font-medium text-ink-muted">
                      +{extraMovesCount} más
                    </span>
                  )}
                </div>
              </div>
            )}
          </div>
        </div>
      </article>
    </section>
  );
};

export default PokemonDetailPage;
