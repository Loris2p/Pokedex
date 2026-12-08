import { Component, resource } from '@angular/core';
import { getPokemonList } from '../../api';
import { CartePokemon } from '../../components/carte-pokemon/carte-pokemon';

@Component({
  imports: [CartePokemon],
  selector: 'app-pokemon-list',
  styleUrl: './pokemon-list.css',
  templateUrl: './pokemon-list.html',
})
export class PokemonList {
  pokemons = resource({
    loader: ({ abortSignal }) => getPokemonList(abortSignal),
  });
}
