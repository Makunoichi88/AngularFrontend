import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { Suma } from './suma/suma';
import { Imagen } from './imagen/imagen';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, Suma, Imagen],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  
}
