import { Component, inject, signal } from '@angular/core';
import { CurrencyPipe } from '@angular/common';
import { HttpErrorResponse } from '@angular/common/http';
import { Router, RouterLink } from '@angular/router';
import { Tienda } from '../../servicios/tienda';
import { Auth } from '../../servicios/auth';
import { Pedidos } from '../../servicios/pedidos';
@Component({ imports: [CurrencyPipe, RouterLink], selector: 'app-carrito', styleUrl: './carrito.css', templateUrl: './carrito.html' })
export class Carrito {
  protected tienda = inject(Tienda);
  protected auth = inject(Auth);
  private pedidos = inject(Pedidos);
  private router = inject(Router);
  readonly enviando = signal(false);
  readonly error = signal('');
  confirmar() {
    this.error.set('');
    this.enviando.set(true);
    const items = this.tienda.items().map(i => ({ producto_id: i.producto.id, cantidad: i.cantidad }));
    this.pedidos.crear(items).subscribe({ next: pedido => { this.tienda.vaciar(); this.tienda.cargarProductos(); this.enviando.set(false); this.router.navigate(['/pedido', pedido.id]); }, error: (e: HttpErrorResponse) => { this.error.set(e.error?.error ?? 'No hay conexión con la API'); this.enviando.set(false); if (e.status === 409) this.tienda.cargarProductos(); } });
  }
}
