import { Component, resource } from '@angular/core';
import { CartePokemon } from '../carte-pokemon/carte-pokemon';

interface PokemonListItem {
  id: number;
  name: string;
  url: string;
  img_url: string;
}
@Component({
  imports: [CartePokemon],
  selector: 'app-pokemon-list',
  styleUrl: './pokemon-list.css',
  templateUrl: './pokemon-list.html',
})
export class PokemonList {
  pokemons = resource({
    loader: async () => {
      const resp = await fetch('https://pokeapi.co/api/v2/pokemon?limit=151');
      if (!resp.ok) {
        throw new Error('...');
      }
      const data = await resp.json();
      return data.results.map((item: { name: string; url: string }): PokemonListItem => {
        const id = Number(item.url.split('/').filter(Boolean).pop());

        return {
          id,
          name: item.name,
          url: item.url,
          img_url:
            'https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/home/' +
            id +
            '.png',
        };
      });
    },
  });
}
