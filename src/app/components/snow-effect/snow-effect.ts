import { ChangeDetectionStrategy, Component } from '@angular/core';

interface Snowflake {
  id: number;
  glyph: string;
  left: number;
  size: number;
  duration: number;
  delay: number;
  drift: number;
  opacity: number;
}

const GLYPHS = ['❄', '❅', '❆', '•', '•'];

@Component({
  selector: 'app-snow-effect',
  templateUrl: './snow-effect.html',
  styleUrl: './snow-effect.css',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class SnowEffect {
  readonly flakes: Snowflake[] = Array.from({ length: 120 }, (_, id) => {
    const glyph = GLYPHS[id % GLYPHS.length];
    const isDot = glyph === '•';
    return {
      id,
      glyph,
      left: Math.random() * 100,
      size: isDot ? 0.55 + Math.random() * 0.7 : 0.7 + Math.random() * 1.15,
      duration: 4.5 + Math.random() * 8,
      delay: -Math.random() * 12,
      drift: -45 + Math.random() * 90,
      opacity: 0.45 + Math.random() * 0.55,
    };
  });
}
