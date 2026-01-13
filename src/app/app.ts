import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  protected readonly title = signal('PRACTICACAMARON');
  protected readonly year = signal('2026 eneroooo');
  public readonly day = signal('12 arroz');
}
