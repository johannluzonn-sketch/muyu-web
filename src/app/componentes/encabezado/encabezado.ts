import { Component, inject } from '@angular/core';
import { RouterLink, RouterLinkActive } from '@angular/router';
import { Auth } from '../../servicios/auth';
import { Tienda } from '../../servicios/tienda';

@Component({
  selector: 'app-encabezado',
  imports: [RouterLink, RouterLinkActive],
  templateUrl: './encabezado.html',
  styleUrl: './encabezado.css',
})
export class Encabezado {
  protected auth = inject(Auth);
  salir() { this.auth.salir(); }
  protected tienda = inject(Tienda);   // la misma tienda que usan las páginas
}
