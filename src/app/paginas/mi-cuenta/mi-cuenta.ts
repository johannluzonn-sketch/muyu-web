import { Component, inject, signal, computed } from '@angular/core';
import { DatePipe, CurrencyPipe } from '@angular/common';
import { Router, RouterLink } from '@angular/router';
import { HttpErrorResponse } from '@angular/common/http';
import { Auth } from '../../servicios/auth';
import { Pedidos } from '../../servicios/pedidos';
import { Perfil } from '../../modelos/auth';
import { PedidoApi } from '../../modelos/pedido';
@Component({ imports: [DatePipe, CurrencyPipe, RouterLink], selector: 'app-mi-cuenta', styleUrl: './mi-cuenta.css', templateUrl: './mi-cuenta.html' })
export class MiCuenta {
  private auth = inject(Auth);
  private pedidos = inject(Pedidos);
  private router = inject(Router);
  readonly perfil = signal<Perfil | null>(null);
  readonly misPedidos = signal<PedidoApi[]>([]);
  readonly error = signal('');
  readonly iniciales = computed(() => (this.perfil()?.nombre ?? '').split(' ').filter(Boolean).slice(0,2).map(p => p[0].toUpperCase()).join(''));
  readonly gastado = computed(() => this.misPedidos().filter(p => p.estado !== 'cancelado').reduce((suma,p) => suma + Number(p.total),0));
  constructor() { this.auth.perfil().subscribe({ next: datos => this.perfil.set(datos), error: (e: HttpErrorResponse) => this.error.set(e.error?.error ?? 'No hay conexión con la API') }); this.pedidos.misPedidos().subscribe({ next: lista => this.misPedidos.set(lista) }); }
  salir() { this.auth.salir(); this.router.navigate(['/login']); }
}
