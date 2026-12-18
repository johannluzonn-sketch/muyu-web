import { Component, inject, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { CurrencyPipe, DatePipe } from '@angular/common';
import { HttpErrorResponse } from '@angular/common/http';
import { Admin } from '../../servicios/admin';
import { PedidoVerificado } from '../../modelos/pedido';
const ENTREGABLES = ['pendiente', 'pagado', 'enviado'];
@Component({ imports: [FormsModule, CurrencyPipe, DatePipe], selector: 'app-entregar', styleUrl: './entregar.css', templateUrl: './entregar.html' })
export class Entregar {
  private admin = inject(Admin);
  texto = '';
  readonly codigo = signal('');
  readonly pedido = signal<PedidoVerificado | null>(null);
  readonly error = signal('');
  readonly exito = signal('');
  static extraerCodigo(texto: string) { return texto.trim().split('/').filter(Boolean).pop() ?? ''; }
  puedeEntregar(p: PedidoVerificado) { return ENTREGABLES.includes(p.estado); }
  buscar() { this.error.set(''); this.exito.set(''); this.pedido.set(null); this.codigo.set(Entregar.extraerCodigo(this.texto)); this.admin.verificar(this.codigo()).subscribe({ next: p => this.pedido.set(p), error: (e: HttpErrorResponse) => this.error.set(e.error?.error ?? 'No hay conexión con la API') }); }
  entregar() { this.error.set(''); this.admin.entregar(this.codigo()).subscribe({ next: r => { this.exito.set(r.mensaje); this.pedido.update(p => p ? {...p,...r.pedido} : p); }, error: (e: HttpErrorResponse) => this.error.set(e.error?.error ?? 'No hay conexión con la API') }); }
}
