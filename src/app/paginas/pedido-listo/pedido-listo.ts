import { Component, OnInit, inject, input, signal } from '@angular/core';
import { CurrencyPipe, DatePipe } from '@angular/common';
import { RouterLink } from '@angular/router';
import { HttpErrorResponse } from '@angular/common/http';
import { Pedidos } from '../../servicios/pedidos';
import { PedidoApi } from '../../modelos/pedido';

@Component({
  imports: [CurrencyPipe, DatePipe, RouterLink],
  selector: 'app-pedido-listo',
  styleUrl: './pedido-listo.css',
  templateUrl: './pedido-listo.html',
})
export class PedidoListo implements OnInit {
  private pedidos = inject(Pedidos);
  id = input.required<string>();
  readonly pedido = signal<PedidoApi | null>(null);
  readonly error = signal('');

  ngOnInit() {
    this.pedidos.obtener(Number(this.id())).subscribe({
      next: datos => this.pedido.set(datos),
      error: (e: HttpErrorResponse) => this.error.set(e.error?.error ?? 'No hay conexión con la API'),
    });
  }

  imprimir() {
    window.print();
  }
}

