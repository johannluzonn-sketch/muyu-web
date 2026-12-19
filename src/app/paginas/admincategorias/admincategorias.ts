import { Component, inject, signal } from '@angular/core';
import { HttpErrorResponse } from '@angular/common/http';
import { FormControl, ReactiveFormsModule, Validators } from '@angular/forms';
import { Admin } from '../../servicios/admin';
import { Categoria } from '../../modelos/producto';

@Component({
  selector: 'app-admincategorias',
  imports: [ReactiveFormsModule],
  // Reutilizamos los estilos de la pantalla de productos
  styleUrl: '../adminproductos/adminproductos.css',
  templateUrl: './admincategorias.html',
})
export class AdminCategorias {
  private admin = inject(Admin);

  readonly categorias = signal<Categoria[]>([]);
  readonly editandoId = signal<number | null>(null);
  readonly guardando = signal(false);
  readonly exito = signal('');
  readonly error = signal('');

  // Formulario reactivo con validaciones
  readonly nombre = new FormControl('', {
    nonNullable: true,
    validators: [Validators.required, Validators.minLength(2), Validators.maxLength(100)],
  });

  constructor() {
    this.cargar();
  }

  cargar() {
    this.admin.categorias().subscribe({
      next: lista => this.categorias.set(lista),
      error: () => this.error.set('No se pudieron cargar las categorías'),
    });
  }

  guardar() {
    this.exito.set('');
    this.error.set('');
    const texto = this.nombre.value.trim();
    if (this.nombre.invalid || texto.length < 2) {
      this.nombre.markAsTouched();
      return;
    }
    this.guardando.set(true);
    const id = this.editandoId();
    const peticion = id
      ? this.admin.actualizarCategoria(id, texto)
      : this.admin.crearCategoria(texto);

    peticion.subscribe({
      next: () => {
        this.exito.set(id ? `Se actualizó "${texto}"` : `Se creó "${texto}"`);
        this.cancelar();
        this.cargar();
        this.guardando.set(false);
      },
      error: (e: HttpErrorResponse) => {
        this.error.set(e.error?.error ?? 'No hay conexión con la API');
        this.guardando.set(false);
      },
    });
  }

  editar(c: Categoria) {
    this.editandoId.set(c.id);
    this.nombre.setValue(c.nombre);
    this.exito.set('');
    this.error.set('');
  }

  cancelar() {
    this.editandoId.set(null);
    this.nombre.reset('');
  }

  desactivar(c: Categoria) {
    if (!confirm(`¿Desactivar la categoría "${c.nombre}"?`)) return;
    this.exito.set('');
    this.error.set('');
    this.admin.desactivarCategoria(c.id).subscribe({
      next: () => {
        this.exito.set(`"${c.nombre}" se desactivó`);
        if (this.editandoId() === c.id) this.cancelar();
        this.cargar();
      },
      error: (e: HttpErrorResponse) => {
        // 409 si todavía tiene productos activos
        this.error.set(e.error?.error ?? 'No hay conexión con la API');
      },
    });
  }
}
