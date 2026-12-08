import { computed, Injectable, signal } from '@angular/core';
@Injectable({ providedIn: 'root' })
export class EquipeStore {
  readonly pokemons = signal<{id : number, name: string;  }[]>([]);
  add(id:number, name: string) {
    if (this.isFull() || this.has(name)) {
      return;
    }
    this.pokemons.update((pokemons) => [...pokemons, { id,name}]);
  }
  remove(name: string) {
    this.pokemons.update((pokemons) => this.pokemons().filter((p) => p.name !== name));
  }
  readonly count = computed(() => this.pokemons().length);
  readonly isFull = computed(() => this.count() >= 6);
  has(name: string) {
    return this.pokemons().some((p) => p.name === name);
  }
}
