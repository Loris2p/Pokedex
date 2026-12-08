import { environment } from '../environments/environment';

export interface PokemonListItem {
  id: number;
  name: string;
  url: string;
  img_url: string;
}

export async function getPokemonList(signal?: AbortSignal): Promise<PokemonListItem[]> {
  const resp = await fetch(`${environment.apiUrl}/pokemon?limit=151`, { signal });
  if (!resp.ok) {
    throw new Error(`Erreur HTTP ${resp.status}`);
  }
  const data = await resp.json();
  return data.results.map((item: { name: string; url: string }): PokemonListItem => {
    const id = Number(item.url.split('/').filter(Boolean).pop());
    return {
      id,
      name: item.name,
      url: item.url,
      img_url: `https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/home/${id}.png`,
    };
  });
}
export interface PokemonStat {
  name: string;
  value: number;
}

export interface PokemonDetail {
  id: number;
  name: string;
  image: string;
  types: string[];
  height: number;
  weight: number;
  stats: PokemonStat[];
}

export class PokemonNotFoundError extends Error {
  constructor(slug: string) {
    super(`Pokémon introuvable : ${slug}`);
    this.name = 'PokemonNotFoundError';
  }
}

export async function getPokemonData(
  slug: string,
  signal?: AbortSignal,
): Promise<PokemonDetail> {
  const resp = await fetch(
    `${environment.apiUrl}/pokemon/${encodeURIComponent(slug.toLowerCase())}`,
    { signal },
  );
  if (resp.status === 404) {
    throw new PokemonNotFoundError(slug);
  }
  if (!resp.ok) {
    throw new Error(`Erreur HTTP ${resp.status}`);
  }
  const data = await resp.json();
  return {
    id: data.id,
    name: data.name,
    image:
      data.sprites.other?.home?.front_default ??
      data.sprites.other?.['official-artwork']?.front_default ??
      data.sprites.front_default,
    types: data.types.map((t: { type: { name: string } }) => t.type.name),
    height: data.height / 10,
    weight: data.weight / 10,
    stats: data.stats.map((s: { base_stat: number; stat: { name: string } }) => ({
      name: s.stat.name,
      value: s.base_stat,
    })),
  };
}
