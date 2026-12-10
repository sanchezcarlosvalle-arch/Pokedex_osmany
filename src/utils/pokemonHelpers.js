export const POKEMON_TYPES = {
  normal: { label: 'Normal', badge: 'bg-stone-100 text-stone-700 border-stone-200', stage: 'from-stone-100 to-slate-50' },
  fire: { label: 'Fuego', badge: 'bg-orange-100 text-orange-800 border-orange-200', stage: 'from-orange-50 to-amber-50' },
  water: { label: 'Agua', badge: 'bg-sky-100 text-sky-800 border-sky-200', stage: 'from-sky-50 to-cyan-50' },
  electric: { label: 'Eléctrico', badge: 'bg-amber-100 text-amber-800 border-amber-200', stage: 'from-amber-50 to-yellow-50' },
  grass: { label: 'Planta', badge: 'bg-emerald-100 text-emerald-800 border-emerald-200', stage: 'from-emerald-50 to-teal-50' },
  ice: { label: 'Hielo', badge: 'bg-cyan-100 text-cyan-800 border-cyan-200', stage: 'from-cyan-50 to-sky-50' },
  fighting: { label: 'Lucha', badge: 'bg-red-100 text-red-800 border-red-200', stage: 'from-red-50 to-orange-50' },
  poison: { label: 'Veneno', badge: 'bg-purple-100 text-purple-800 border-purple-200', stage: 'from-purple-50 to-fuchsia-50' },
  ground: { label: 'Tierra', badge: 'bg-yellow-100 text-yellow-900 border-yellow-200', stage: 'from-yellow-50 to-amber-50' },
  flying: { label: 'Volador', badge: 'bg-indigo-100 text-indigo-800 border-indigo-200', stage: 'from-indigo-50 to-sky-50' },
  psychic: { label: 'Psíquico', badge: 'bg-pink-100 text-pink-800 border-pink-200', stage: 'from-pink-50 to-rose-50' },
  bug: { label: 'Bicho', badge: 'bg-lime-100 text-lime-800 border-lime-200', stage: 'from-lime-50 to-emerald-50' },
  rock: { label: 'Roca', badge: 'bg-amber-100/80 text-stone-800 border-stone-300', stage: 'from-stone-100 to-amber-50' },
  ghost: { label: 'Fantasma', badge: 'bg-violet-100 text-violet-800 border-violet-200', stage: 'from-violet-50 to-purple-50' },
  dragon: { label: 'Dragón', badge: 'bg-blue-100 text-blue-800 border-blue-200', stage: 'from-blue-50 to-indigo-50' },
  dark: { label: 'Siniestro', badge: 'bg-slate-200 text-slate-800 border-slate-300', stage: 'from-slate-100 to-zinc-100' },
  steel: { label: 'Acero', badge: 'bg-slate-100 text-slate-700 border-slate-300', stage: 'from-slate-100 to-sky-50' },
  fairy: { label: 'Hada', badge: 'bg-rose-100 text-rose-800 border-rose-200', stage: 'from-rose-50 to-pink-50' },
};

export const STAT_CONFIG = {
  hp: { label: 'PS', fullName: 'Puntos de Salud', bar: 'bg-emerald-500' },
  attack: { label: 'ATQ', fullName: 'Ataque', bar: 'bg-rose-500' },
  defense: { label: 'DEF', fullName: 'Defensa', bar: 'bg-amber-500' },
  'special-attack': { label: 'AE', fullName: 'Ataque Especial', bar: 'bg-sky-500' },
  'special-defense': { label: 'DE', fullName: 'Defensa Especial', bar: 'bg-violet-500' },
  speed: { label: 'VEL', fullName: 'Velocidad', bar: 'bg-cyan-500' },
};

export function capitalizeSlug(slug) {
  if (!slug) return '—';
  return slug
    .split('-')
    .map((word) => word.charAt(0).toUpperCase() + word.slice(1))
    .join(' ');
}

export function getTypeMeta(typeName) {
  return (
    POKEMON_TYPES[typeName] ?? {
      label: capitalizeSlug(typeName),
      badge: 'bg-slate-100 text-slate-700 border-slate-200',
      stage: 'from-slate-100 to-slate-50',
    }
  );
}

export function formatCatalogNumber(id) {
  if (id === undefined || id === null) return '#0000';
  return `#${String(id).padStart(4, '0')}`;
}

export function readBaseStat(pokemon, statKey) {
  return pokemon?.stats?.find((entry) => entry?.stat?.name === statKey)?.base_stat ?? 0;
}

export function resolvePokemonImage(pokemon, { isShiny = false } = {}) {
  const artwork = pokemon?.sprites?.other?.['official-artwork'];
  if (isShiny) {
    return (
      artwork?.front_shiny ||
      pokemon?.sprites?.front_shiny ||
      artwork?.front_default ||
      pokemon?.sprites?.front_default ||
      ''
    );
  }
  return (
    artwork?.front_default ||
    pokemon?.sprites?.front_default ||
    (pokemon?.id
      ? `https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/${pokemon.id}.png`
      : '')
  );
}
