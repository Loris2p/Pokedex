import { Routes } from '@angular/router';
import { NotFoundPage } from './pages/not-found-page/not-found-page';
import { PokemonList } from './pages/pokemon-list/pokemon-list';
import { PokemonPage } from './pages/pokemon-page/pokemon-page';

export const routes: Routes = [
  { path: '', component: PokemonList },
  { path: 'pokemon/:slug', component: PokemonPage },
  { path: '**', component: NotFoundPage },
];
