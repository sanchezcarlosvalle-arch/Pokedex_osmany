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

const PokemonRow = ({ entry }) => {
  const { isFavorite, toggleFavorite } = usePokedex();
  const saved = isFavorite(entry?.id);
  const typeKeys = entry?.types?.map((t) => t?.type?.name).filter(Boolean) ?? [];
  const spriteUrl = resolvePokemonImage(entry);

  const hp = readBaseStat(entry, 'hp');
  const atk = readBaseStat(entry, 'attack');
  const def = readBaseStat(entry, 'defense');
  const spd = readBaseStat(entry, 'speed');

  return (
    <tr className="border-b border-line-soft transition-colors last:border-b-0 hover:bg-surface-alt">
      <td className="py-2.5 pr-3 pl-4 font-mono text-xs font-bold text-ink-muted">
        {formatCatalogNumber(entry?.id)}
      </td>
      <td className="px-3 py-2.5">
        <Link to={`/pokemon/${entry?.id}`} className="flex items-center gap-3 group">
          <img
            src={spriteUrl}
            alt={capitalizeSlug(entry?.name)}
            loading="lazy"
            className="size-10 object-contain"
          />
          <span className="font-bold text-ink-primary group-hover:text-crimson">
            {capitalizeSlug(entry?.name)}
          </span>
        </Link>
      </td>
      <td className="px-3 py-2.5">
        <div className="flex flex-wrap gap-1">
          {typeKeys.map((typeKey) => {
            const meta = getTypeMeta(typeKey);
            return (
              <span
                key={typeKey}
                className={`rounded-md border px-2 py-0.5 text-[11px] font-semibold ${meta.badge}`}
              >
                {meta.label}
              </span>
            );
          })}
        </div>
      </td>
      <td className="hidden px-3 py-2.5 text-center font-mono text-xs font-bold text-emerald-700 sm:table-cell">
        {hp}
      </td>
      <td className="hidden px-3 py-2.5 text-center font-mono text-xs font-bold text-rose-700 sm:table-cell">
        {atk}
      </td>
      <td className="hidden px-3 py-2.5 text-center font-mono text-xs font-bold text-amber-700 md:table-cell">
        {def}
      </td>
      <td className="hidden px-3 py-2.5 text-center font-mono text-xs font-bold text-cyan-700 md:table-cell">
        {spd}
      </td>
      <td className="py-2.5 pr-4 pl-3">
        <div className="flex items-center justify-end gap-2">
          <button
            type="button"
            onClick={() => toggleFavorite(entry?.id)}
            aria-label={saved ? 'Quitar de Favoritos' : 'Añadir a Favoritos'}
            className={`flex size-8 items-center justify-center rounded-lg border transition-colors cursor-pointer ${
              saved
                ? 'border-crimson bg-crimson text-white'
                : 'border-line bg-surface text-ink-muted hover:border-crimson/40 hover:text-crimson'
            }`}
          >
            <FiHeart size={13} className={saved ? 'fill-current' : ''} />
          </button>
          <Link
            to={`/pokemon/${entry?.id}`}
            className="inline-flex items-center gap-1 rounded-lg bg-ink-primary px-2.5 py-1.5 text-xs font-semibold text-white transition-colors hover:bg-crimson"
          >
            <span className="hidden sm:inline">Ficha</span>
            <FiArrowRight size={13} />
          </Link>
        </div>
      </td>
    </tr>
  );
};

export default PokemonRow;
