import { Component, computed, input } from '@angular/core';
import { RouterLink } from '@angular/router';

@Component({
  imports: [
    RouterLink
  ],
  selector: 'app-carte-pokemon',
  styleUrl: './carte-pokemon.css',
  templateUrl: './carte-pokemon.html',
})
export class CartePokemon {
  readonly id = input.required<number>();
  readonly name = input.required<string>();
  readonly formattedId = computed(() => `#${String(this.id()).padStart(3, '0')}`);
  readonly img_url = computed(
    () =>
      `https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/home/${this.id()}.png`,
  );
}
