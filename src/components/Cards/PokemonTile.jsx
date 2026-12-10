import { Link } from 'react-router';
import { FiArrowRight, FiHeart } from 'react-icons/fi';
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

  const hpVal = readBaseStat(entry, 'hp');
  const atkVal = readBaseStat(entry, 'attack');
  const spdVal = readBaseStat(entry, 'speed');

  return (
    <article className="group flex flex-col overflow-hidden rounded-2xl border border-line bg-surface shadow-xs transition-all duration-200 hover:-translate-y-0.5 hover:shadow-md">
      <div
        className={`relative flex flex-col items-center bg-gradient-to-br ${primaryType.stage} px-4 pt-3.5 pb-4`}
      >
        <div className="flex w-full items-center justify-between">
          <span className="rounded-full bg-surface/85 px-2.5 py-0.5 font-mono text-[11px] font-semibold text-ink-secondary backdrop-blur-xs">
            {formatCatalogNumber(entry?.id)}
          </span>
          <button
            type="button"
            onClick={() => toggleFavorite(entry?.id)}
            aria-label={saved ? 'Quitar de Favoritos' : 'Añadir a Favoritos'}
            title={saved ? 'En Favoritos' : 'Añadir a Favoritos'}
            className={`flex size-8 items-center justify-center rounded-full border transition-colors cursor-pointer ${
              saved
                ? 'border-crimson-border bg-crimson text-white'
                : 'border-line bg-surface/90 text-ink-muted hover:border-crimson/40 hover:text-crimson'
            }`}
          >
            <FiHeart size={14} className={saved ? 'fill-current' : ''} />
          </button>
        </div>

        <Link to={`/pokemon/${entry?.id}`} className="mt-2 block">
          <img
            src={spriteUrl}
            alt={capitalizeSlug(entry?.name)}
            loading="lazy"
            className="size-28 object-contain transition-transform duration-200 group-hover:scale-105"
          />
        </Link>
      </div>

      <div className="flex flex-1 flex-col justify-between gap-3.5 p-4">
        <div>
          <h2 className="text-lg font-bold tracking-tight text-ink-primary">
            {capitalizeSlug(entry?.name)}
          </h2>

          <div className="mt-2 flex flex-wrap gap-1.5">
            {typeKeys.map((typeKey) => {
              const meta = getTypeMeta(typeKey);
              return (
                <span
                  key={typeKey}
                  className={`rounded-full border px-2.5 py-0.5 text-[11px] font-semibold ${meta.badge}`}
                >
                  {meta.label}
                </span>
              );
            })}
          </div>
        </div>

        <div className="grid grid-cols-3 gap-2 rounded-xl bg-surface-alt p-2 text-center">
          <div>
            <span className="block font-mono text-[10px] font-medium text-ink-muted uppercase">
              PS
            </span>
            <span className="font-mono text-xs font-bold text-ink-primary">{hpVal}</span>
          </div>
          <div>
            <span className="block font-mono text-[10px] font-medium text-ink-muted uppercase">
              ATQ
            </span>
            <span className="font-mono text-xs font-bold text-ink-primary">{atkVal}</span>
          </div>
          <div>
            <span className="block font-mono text-[10px] font-medium text-ink-muted uppercase">
              VEL
            </span>
            <span className="font-mono text-xs font-bold text-ink-primary">{spdVal}</span>
          </div>
        </div>

        <Link
          to={`/pokemon/${entry?.id}`}
          className="inline-flex items-center justify-center gap-1.5 rounded-xl bg-ink-primary px-3.5 py-2 text-xs font-semibold text-white transition-colors hover:bg-crimson"
        >
          <span>Ver ficha</span>
          <FiArrowRight size={13} />
        </Link>
      </div>
    </article>
  );
};

export default PokemonTile;
