const API_ROOT = 'https://pokeapi.co/api/v2';

function normalizeFlavor(rawText) {
  return (rawText ?? '').replace(/[\f\n\r]+/g, ' ').replace(/\s+/g, ' ').trim();
}

function selectSpanishOrEnglish(entries, property) {
  if (!Array.isArray(entries)) return '';
  const spanish = entries.find((entry) => entry?.language?.name === 'es');
  if (spanish?.[property]) return normalizeFlavor(spanish[property]);
  const english = entries.find((entry) => entry?.language?.name === 'en');
  return normalizeFlavor(english?.[property]);
}

class PokeApiClient {
  constructor() {
    this.detailCache = new Map();
    this.speciesCache = new Map();
  }

  async requestJson(endpoint) {
    const res = await fetch(endpoint);
    if (!res.ok) {
      throw new Error(`Error al consultar PokéAPI (HTTP ${res.status})`);
    }
    return res.json();
  }

  parseIdFromUrl(url) {
    const segments = (url ?? '').split('/').filter(Boolean);
    const parsed = Number(segments[segments.length - 1]);
    return Number.isFinite(parsed) ? parsed : null;
  }

  async getPokemon(identifier) {
    const key = String(identifier).trim().toLowerCase();
    if (!key) {
      throw new Error('Debes indicar un nombre o número de Pokémon válido.');
    }

    if (this.detailCache.has(key)) {
      return this.detailCache.get(key);
    }

    const payload = await this.requestJson(`${API_ROOT}/pokemon/${encodeURIComponent(key)}`);
    this.detailCache.set(String(payload.id), payload);
    this.detailCache.set(payload.name.toLowerCase(), payload);
    return payload;
  }

  async getSpecies(urlOrId) {
    const key = String(urlOrId);
    if (this.speciesCache.has(key)) {
      return this.speciesCache.get(key);
    }

    const targetUrl = key.startsWith('http')
      ? key
      : `${API_ROOT}/pokemon-species/${encodeURIComponent(key)}`;

    const payload = await this.requestJson(targetUrl);
    this.speciesCache.set(key, payload);
    this.speciesCache.set(String(payload.id), payload);
    return payload;
  }

  async getPokemonPage(page = 1, pageSize = 20) {
    const offset = (page - 1) * pageSize;
    const summary = await this.requestJson(
      `${API_ROOT}/pokemon?offset=${offset}&limit=${pageSize}`,
    );

    const results = await Promise.allSettled(
      summary.results.map((item) => this.getPokemon(this.parseIdFromUrl(item.url) || item.name)),
    );

    const records = results
      .filter((entry) => entry.status === 'fulfilled')
      .map((entry) => entry.value);

    return {
      records,
      totalCount: summary.count,
    };
  }

  async getFullPokemonProfile(identifier) {
    const pokemon = await this.getPokemon(identifier);
    let species = null;

    try {
      species = await this.getSpecies(pokemon.species?.url ?? pokemon.id);
    } catch {
      // Algunas variantes especiales no tienen registro directo de especie.
    }

    return {
      pokemon,
      lore: {
        description: selectSpanishOrEnglish(species?.flavor_text_entries, 'flavor_text'),
        category: selectSpanishOrEnglish(species?.genera, 'genus'),
        habitat: species?.habitat?.name ?? null,
        captureRate: species?.capture_rate ?? null,
        isLegendary: Boolean(species?.is_legendary),
        isMythical: Boolean(species?.is_mythical),
      },
    };
  }

  async getBatchByIds(idList) {
    if (!idList.length) return [];
    const results = await Promise.allSettled(idList.map((id) => this.getPokemon(id)));
    return results
      .filter((entry) => entry.status === 'fulfilled')
      .map((entry) => entry.value);
  }
}

export default PokeApiClient;
