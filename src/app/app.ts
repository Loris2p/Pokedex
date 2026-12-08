import { Component, signal } from '@angular/core';
import { RouterLink, RouterOutlet } from '@angular/router';
import { SnowEffect } from './components/snow-effect/snow-effect';

@Component({
  imports: [RouterOutlet, RouterLink, SnowEffect],
  selector: 'app-root',
  styleUrl: './app.css',
  templateUrl: './app.html',
})
export class App {
  protected readonly title = signal('Pokedex');
}
