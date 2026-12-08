import { Component, signal , inject} from '@angular/core';
import { RouterLink, RouterOutlet } from '@angular/router';
import { SnowEffect } from './components/snow-effect/snow-effect';
import { EquipeStore } from './equipe.store';

@Component({
  imports: [RouterOutlet, RouterLink, SnowEffect],
  selector: 'app-root',
  styleUrl: './app.css',
  templateUrl: './app.html',
})
export class App {
  equipe =inject(EquipeStore);
  protected readonly title = signal('Pokedex');
}
