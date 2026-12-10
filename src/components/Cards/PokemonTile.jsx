import { Link } from 'react-router';
import { FiArrowUpRight, FiHeart } from 'react-icons/fi';
import { usePokedex } from '../../context/PokedexContext';
import {
  capitalizeSlug,
  formatCatalogNumber,
  getTypeMeta,
  readBaseStat,
  resolvePokemonImage,
} from '../../utils/pokemonHelpers';

const PokemonTile = ({ entry }) => {
  const { isFavorite, toggleFavorite } = usePokedex();
  const saved = isFavorite(entry?.id);
  const typeKeys = entry?.types?.map((t) => t?.type?.name).filter(Boolean) ?? [];
  const primaryType = getTypeMeta(typeKeys[0]);
  const spriteUrl = resolvePokemonImage(entry);

  const quickStats = [
    { label: 'PS', value: readBaseStat(entry, 'hp'), bar: 'bg-emerald-500' },
    { label: 'ATQ', value: readBaseStat(entry, 'attack'), bar: 'bg-rose-500' },
    { label: 'VEL', value: readBaseStat(entry, 'speed'), bar: 'bg-cyan-500' },
  ];

  return (
    <article className="group flex overflow-hidden rounded-2xl border border-line bg-surface shadow-xs transition-all duration-200 hover:-translate-y-0.5 hover:border-crimson/30 hover:shadow-md">
      {/* Zona izquierda con arte del Pokémon */}
      <Link
        to={`/pokemon/${entry?.id}`}
        className={`relative flex w-32 shrink-0 flex-col items-center justify-center bg-gradient-to-br ${primaryType.stage} p-3 sm:w-36`}
      >
        <span className="absolute top-2.5 left-2.5 rounded-md bg-surface/85 px-1.5 py-0.5 font-mono text-[10px] font-bold text-ink-secondary">
          {formatCatalogNumber(entry?.id)}
        </span>
        <img
          src={spriteUrl}
          alt={capitalizeSlug(entry?.name)}
          loading="lazy"
          className="mt-3 size-24 object-contain transition-transform duration-200 group-hover:scale-110"
        />
      </Link>

      {/* Zona derecha con metadatos y mini barras */}
      <div className="flex min-w-0 flex-1 flex-col justify-between p-3.5">
        <div>
          <div className="flex items-start justify-between gap-2">
            <Link
              to={`/pokemon/${entry?.id}`}
              className="truncate text-base font-extrabold tracking-tight text-ink-primary transition-colors group-hover:text-crimson"
            >
              {capitalizeSlug(entry?.name)}
            </Link>

            <button
              type="button"
              onClick={() => toggleFavorite(entry?.id)}
              aria-label={saved ? 'Quitar de Favoritos' : 'Añadir a Favoritos'}
              title={saved ? 'En Favoritos' : 'Añadir a Favoritos'}
              className={`flex size-7 shrink-0 items-center justify-center rounded-lg border transition-colors cursor-pointer ${
                saved
                  ? 'border-crimson bg-crimson text-white'
                  : 'border-line bg-surface-alt text-ink-muted hover:border-crimson/40 hover:text-crimson'
              }`}
            >
              <FiHeart size={13} className={saved ? 'fill-current' : ''} />
            </button>
          </div>

          <div className="mt-1.5 flex flex-wrap gap-1">
            {typeKeys.map((typeKey) => {
              const meta = getTypeMeta(typeKey);
              return (
                <span
                  key={typeKey}
                  className={`rounded-md border px-2 py-0.5 text-[10px] font-semibold ${meta.badge}`}
                >
                  {meta.label}
                </span>
              );
            })}
          </div>
        </div>

        <div className="mt-3 space-y-1.5">
          {quickStats.map((stat) => (
            <div key={stat.label} className="flex items-center gap-2">
              <span className="w-7 font-mono text-[10px] font-semibold text-ink-muted">
                {stat.label}
              </span>
              <div className="h-1.5 flex-1 overflow-hidden rounded-full bg-line-soft">
                <div
                  className={`h-full rounded-full ${stat.bar}`}
                  style={{ width: `${Math.min(100, Math.round((stat.value / 180) * 100))}%` }}
                />
              </div>
              <span className="w-6 text-right font-mono text-[10px] font-bold text-ink-primary">
                {stat.value}
              </span>
            </div>
          ))}
        </div>

        <div className="mt-3 flex justify-end">
          <Link
            to={`/pokemon/${entry?.id}`}
            className="inline-flex items-center gap-1 text-xs font-bold text-ink-secondary transition-colors hover:text-crimson"
          >
            <span>Abrir ficha</span>
            <FiArrowUpRight size={13} />
          </Link>
        </div>
      </div>
    </article>
  );
};

export default PokemonTile;
