import { Component, input, output, signal } from '@angular/core';
import { CurrencyPipe } from '@angular/common';
import { RouterLink } from '@angular/router';
import { Producto } from '../../modelos/producto';

@Component({
  imports: [RouterLink, CurrencyPipe],
  selector: 'app-tarjeta-producto',
  styleUrl: './tarjeta-producto.css',
  templateUrl: './tarjeta-producto.html',
})
export class TarjetaProduct {
  readonly fallo = signal(false);
  producto = input.required<Producto>();   // entra del padre
  agregar = output<Producto>();            // sale hacia el padre
}
