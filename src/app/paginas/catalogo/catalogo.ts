import { Component, computed, inject } from '@angular/core';
import { toSignal } from '@angular/core/rxjs-interop';
import { FormControl, ReactiveFormsModule } from '@angular/forms';
import { RouterLink } from '@angular/router';
import { startWith } from 'rxjs';
import { Tienda } from '../../servicios/tienda';
import { TarjetaProduct } from '../../componentes/tarjeta-producto/tarjeta-producto';

type Prod = ReturnType<Tienda['productos']>[number] & { categoria?: string };

@Component({
  imports: [RouterLink, ReactiveFormsModule, TarjetaProduct],
  selector: 'app-catalogo',
  styleUrl: './catalogo.css',
  templateUrl: './catalogo.html',
})
export class Catalogo {
  protected tienda = inject(Tienda);

  protected buscar = new FormControl('', { nonNullable: true });
  protected categoria = new FormControl('', { nonNullable: true });

  private texto = toSignal(this.buscar.valueChanges.pipe(startWith('')), { initialValue: '' });
  private elegida = toSignal(this.categoria.valueChanges.pipe(startWith('')), { initialValue: '' });

  protected categorias = computed(() => {
    const nombres = (this.tienda.productos() as Prod[])
      .map((p) => p.categoria)
      .filter((c): c is string => !!c);
    return [...new Set(nombres)].sort();
  });

  protected filtrados = computed(() => {
    const t = this.texto().trim().toLowerCase();
    const c = this.elegida();
    return (this.tienda.productos() as Prod[]).filter(
      (p) => p.nombre.toLowerCase().includes(t) && (!c || p.categoria === c),
    );
  });

  protected limpiar() {
    this.buscar.setValue('');
    this.categoria.setValue('');
  }
}