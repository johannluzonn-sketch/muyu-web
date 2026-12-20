import { Component, inject, signal, computed } from '@angular/core';
import { CurrencyPipe, DatePipe } from '@angular/common';
import { RouterLink } from '@angular/router';
import { HttpErrorResponse } from '@angular/common/http';
import { Admin } from '../../servicios/admin';
import { Pedidos } from '../../servicios/pedidos';
import { PedidoAdmin } from '../../modelos/pedido';

@Component({
  imports: [CurrencyPipe, DatePipe, RouterLink],
  selector: 'app-admin-pedidos',
  styleUrl: './admin-pedidos.css',
  templateUrl: './admin-pedidos.html',
})
export class AdminPedidos {
  private admin = inject(Admin);
  private pedidosApi = inject(Pedidos);

  readonly estados = signal<string[]>([]);      // vienen de la base de datos
  readonly pedidos = signal<PedidoAdmin[]>([]);
  readonly filtro = signal('todos');
  readonly error = signal('');
  readonly exito = signal('');

  readonly visibles = computed(() =>
    this.filtro() === 'todos' ? this.pedidos() : this.pedidos().filter(p => p.estado === this.filtro()));

  readonly conteo = computed(() => {
    const c: Record<string, number> = {};
    for (const e of this.estados()) c[e] = 0;
    for (const p of this.pedidos()) c[p.estado] = (c[p.estado] ?? 0) + 1;
    return c;
  });

  readonly vendido = computed(() => this.pedidos().reduce((suma, p) => suma + Number(p.total), 0));

  constructor() {
    this.pedidosApi.estados().subscribe({
      next: lista => this.estados.set(lista.map(e => e.nombre)),
      error: () => this.error.set('No se pudieron cargar los estados'),
    });
    this.cargar();
  }

  cargar() {
    this.admin.todosLosPedidos().subscribe({
      next: lista => this.pedidos.set(lista),
      error: (e: HttpErrorResponse) => this.error.set(e.error?.error ?? 'No hay conexión con la API'),
    });
  }

  // El estado que viene después del actual (o null si ya es el último)
  siguiente(estado: string): string | null {
    const lista = this.estados();
    const i = lista.indexOf(estado);
    return i >= 0 && i < lista.length - 1 ? lista[i + 1] : null;
  }

  // La fecha llega como "2026-12-22T05:00:00.000Z"; el input date necesita "2026-12-22"
  fechaInput(p: PedidoAdmin) {
    return (p.fecha_estimada ?? '').slice(0, 10);
  }

  avanzar(p: PedidoAdmin) {
    const sig = this.siguiente(p.estado);
    if (sig) this.cambiarEstado(p.id, sig);
  }

  cambiarFecha(p: PedidoAdmin, fecha: string) {
    if (fecha) this.cambiarEstado(p.id, p.estado, fecha);
  }

  private cambiarEstado(id: number, estado: string, fecha?: string) {
    this.error.set('');
    this.exito.set('');
    this.admin.cambiarEstado(id, estado, fecha).subscribe({
      next: datos => {
        this.pedidos.update(lista => lista.map(p => (p.id === id ? { ...p, ...datos } : p)));
        this.exito.set('Pedido actualizado');
      },
      error: (e: HttpErrorResponse) => {
        this.error.set(e.error?.error ?? 'No hay conexión con la API');
        this.cargar();
      },
    });
  }
}
