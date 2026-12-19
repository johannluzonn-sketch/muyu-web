import { Component, inject, signal } from '@angular/core';
import { CurrencyPipe } from '@angular/common';
import { HttpErrorResponse } from '@angular/common/http';
import { AbstractControl, FormControl, FormGroup, ReactiveFormsModule, ValidationErrors, Validators } from '@angular/forms';
import { Router, RouterLink } from '@angular/router';
import { Tienda } from '../../servicios/tienda';
import { Pedidos } from '../../servicios/pedidos';
import { Banco } from '../../modelos/pedido';

// Número de tarjeta: 16 dígitos y verificación de Luhn
function tarjetaValida(control: AbstractControl): ValidationErrors | null {
  const digitos = String(control.value ?? '').replace(/\s+/g, '');
  if (!/^\d{16}$/.test(digitos)) return { tarjeta: true };
  let suma = 0;
  for (let i = 0; i < 16; i++) {
    let d = Number(digitos[15 - i]);
    if (i % 2 === 1) { d *= 2; if (d > 9) d -= 9; }
    suma += d;
  }
  return suma % 10 === 0 ? null : { tarjeta: true };
}

// Vencimiento MM/AA, no vencido
function vencimientoValido(control: AbstractControl): ValidationErrors | null {
  const m = /^(\d{2})\/(\d{2})$/.exec(String(control.value ?? ''));
  if (!m) return { vencimiento: true };
  const mes = Number(m[1]);
  const anio = 2000 + Number(m[2]);
  if (mes < 1 || mes > 12) return { vencimiento: true };
  const ultimoDia = new Date(anio, mes, 0, 23, 59, 59);
  return ultimoDia >= new Date() ? null : { vencimiento: true };
}

@Component({
  imports: [ReactiveFormsModule, CurrencyPipe, RouterLink],
  selector: 'app-pagos',
  styleUrl: './pagos.css',
  templateUrl: './pagos.html',
})
export class Pagos {
  protected tienda = inject(Tienda);
  private pedidos = inject(Pedidos);
  private router = inject(Router);

  readonly bancos = signal<Banco[]>([]);
  readonly enviando = signal(false);
  readonly error = signal('');

  readonly form = new FormGroup({
    cedula_ruc: new FormControl('', {
      nonNullable: true,
      validators: [Validators.required, Validators.pattern(/^\d{10}(\d{3})?$/)],
    }),
    banco_id: new FormControl<number | null>(null, { validators: [Validators.required] }),
    titular: new FormControl('', { nonNullable: true, validators: [Validators.required, Validators.minLength(3)] }),
    numero: new FormControl('', { nonNullable: true, validators: [Validators.required, tarjetaValida] }),
    vence: new FormControl('', { nonNullable: true, validators: [Validators.required, vencimientoValido] }),
    cvv: new FormControl('', { nonNullable: true, validators: [Validators.required, Validators.pattern(/^\d{3}$/)] }),
  });

  constructor() {
    // Los bancos vienen de la base de datos, no están escritos aquí
    this.pedidos.bancos().subscribe({
      next: lista => this.bancos.set(lista),
      error: () => this.error.set('No se pudieron cargar los bancos'),
    });
  }

  protected malo(c: AbstractControl) {
    return c.invalid && c.touched;
  }

  pagar() {
    this.error.set('');
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    const v = this.form.getRawValue();
    const items = this.tienda.items().map(i => ({ producto_id: i.producto.id, cantidad: i.cantidad }));
    this.enviando.set(true);
    // Los datos de la tarjeta NO se envían: solo cédula/RUC y banco emisor
    this.pedidos.crear(items, { banco_id: Number(v.banco_id), cedula_ruc: v.cedula_ruc }).subscribe({
      next: pedido => {
        this.tienda.vaciar();
        this.tienda.cargarProductos();
        this.router.navigate(['/pedido', pedido.id]);
      },
      error: (e: HttpErrorResponse) => {
        this.error.set(e.error?.error ?? 'No hay conexión con la API');
        this.enviando.set(false);
        if (e.status === 409) this.tienda.cargarProductos();   // stock insuficiente
      },
    });
  }
}

