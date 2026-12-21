import { Component, inject } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { Encabezado } from './componentes/encabezado/encabezado';
import { PiePagina } from './componentes/pie-pagina/pie-pagina';
import { Tienda } from './servicios/tienda';

@Component({
  imports: [RouterOutlet, Encabezado, PiePagina],
  selector: 'app-root',
  styleUrl: './app.css',
  templateUrl: './app.html',
})
export class App {
  readonly tienda = inject(Tienda);
}
