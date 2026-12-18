import { Component, inject, signal, computed } from '@angular/core';
import { CurrencyPipe, DatePipe } from '@angular/common';
import { RouterLink } from '@angular/router';
import { HttpErrorResponse } from '@angular/common/http';
import { Admin } from '../../servicios/admin';
import { ESTADOS, PedidoAdmin } from '../../modelos/pedido';
@Component({ imports: [CurrencyPipe, DatePipe, RouterLink], selector: 'app-admin-pedidos', styleUrl: './admin-pedidos.css', templateUrl: './admin-pedidos.html' })
export class AdminPedidos {
  private admin = inject(Admin);
  protected readonly estados = ESTADOS;
  readonly pedidos = signal<PedidoAdmin[]>([]);
  readonly filtro = signal('todos');
  readonly error = signal('');
  readonly exito = signal('');
  readonly visibles = computed(() => this.filtro() === 'todos' ? this.pedidos() : this.pedidos().filter(p => p.estado === this.filtro()));
  readonly conteo = computed(() => { const c: Record<string, number> = {}; for (const e of ESTADOS) c[e] = 0; for (const p of this.pedidos()) c[p.estado] = (c[p.estado] ?? 0) + 1; return c; });
  readonly vendido = computed(() => this.pedidos().filter(p => p.estado !== 'cancelado').reduce((suma,p) => suma + Number(p.total),0));
  constructor() { this.cargar(); }
  cargar() { this.admin.todosLosPedidos().subscribe({ next: lista => this.pedidos.set(lista), error: (e: HttpErrorResponse) => this.error.set(e.error?.error ?? 'No hay conexión con la API') }); }
  cambiarEstado(id: number, estado: string) { this.error.set(''); this.exito.set(''); this.admin.cambiarEstado(id,estado).subscribe({ next: datos => { this.pedidos.update(lista => lista.map(p => p.id === id ? {...p,...datos} : p)); this.exito.set('Estado actualizado'); }, error: (e: HttpErrorResponse) => { this.error.set(e.error?.error ?? 'No hay conexión con la API'); this.cargar(); } }); }
}
