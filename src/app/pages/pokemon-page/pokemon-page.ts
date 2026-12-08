import { Component, computed, input, resource } from '@angular/core';
import { RouterLink } from '@angular/router';
import { getPokemonData, PokemonNotFoundError } from '../../api';

@Component({
  imports: [RouterLink],
  selector: 'app-pokemon-page',
  styleUrl: './pokemon-page.css',
  templateUrl: './pokemon-page.html',
})
export class PokemonPage {
  readonly slug = input.required<string>();

  readonly infos = resource({
    params: () => this.slug(),
    loader: ({ params: slug, abortSignal }) => getPokemonData(slug, abortSignal),
  });

  readonly isNotFound = computed(() => this.infos.error() instanceof PokemonNotFoundError);

  readonly formattedId = computed(() => {
    const id = this.infos.value()?.id;
    return id ? `#${String(id).padStart(3, '0')}` : '';
  });
}
