import { Component, computed, inject, signal } from '@angular/core';
import { AbstractControl, FormControl, FormGroup, ReactiveFormsModule, ValidationErrors, Validators } from '@angular/forms';
import { Admin } from '../../servicios/admin';

interface DefReporte { clave: string; titulo: string; rango: boolean; minimo?: boolean; }

const REPORTES: DefReporte[] = [
  { clave: 'ventas', titulo: 'Ventas por fecha', rango: true },
  { clave: 'ventas-por-producto', titulo: 'Ventas por producto', rango: true },
  { clave: 'pedidos-por-estado', titulo: 'Pedidos por estado', rango: false },
  { clave: 'tributario', titulo: 'Reporte tributario', rango: true },
  { clave: 'stock-bajo', titulo: 'Stock bajo', rango: false, minimo: true },
];

const iso = (d: Date) => d.toISOString().slice(0, 10);
const hoy = () => iso(new Date());
const haceDias = (n: number) => iso(new Date(Date.now() - n * 86400000));

// "desde" no puede ser posterior a "hasta"
function rangoValido(g: AbstractControl): ValidationErrors | null {
  return g.get('desde')!.value <= g.get('hasta')!.value ? null : { rango: true };
}

@Component({
  selector: 'app-adminreportes',
  imports: [ReactiveFormsModule],
  styleUrl: '../adminproductos/adminproductos.css',
  templateUrl: './adminreportes.html',
})
export class AdminReportes {
  private admin = inject(Admin);

  readonly reportes = REPORTES;
  readonly filas = signal<Record<string, unknown>[]>([]);
  readonly columnas = computed(() => (this.filas().length ? Object.keys(this.filas()[0]) : []));
  readonly cargando = signal(false);
  readonly consultado = signal(false);
  readonly error = signal('');

  readonly form = new FormGroup(
    {
      reporte: new FormControl('ventas', { nonNullable: true }),
      desde: new FormControl(haceDias(30), { nonNullable: true, validators: [Validators.required] }),
      hasta: new FormControl(hoy(), { nonNullable: true, validators: [Validators.required] }),
      minimo: new FormControl(5, { nonNullable: true, validators: [Validators.required, Validators.min(0)] }),
    },
    { validators: rangoValido },
  );

  // La definición del reporte elegido en el selector
  get actual(): DefReporte {
    return REPORTES.find(r => r.clave === this.form.controls.reporte.value) ?? REPORTES[0];
  }

  // Solo se envían los parámetros que ese reporte usa
  private params(): Record<string, string> {
    const v = this.form.getRawValue();
    if (this.actual.rango) return { desde: v.desde, hasta: v.hasta };
    if (this.actual.minimo) return { minimo: String(v.minimo) };
    return {};
  }

  etiqueta(columna: string) {
    return columna.replace(/_/g, ' ');
  }

  ver() {
    this.error.set('');
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.cargando.set(true);
    this.admin.reporte(this.actual.clave, this.params()).subscribe({
      next: filas => {
        this.filas.set(filas);
        this.consultado.set(true);
        this.cargando.set(false);
      },
      error: () => {
        this.error.set('No se pudo cargar el reporte');
        this.cargando.set(false);
      },
    });
  }

  descargar(formato: 'xlsx' | 'pdf') {
    this.error.set('');
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.admin.descargarReporte(this.actual.clave, formato, this.params()).subscribe({
      next: archivo => {
        // Crea un enlace temporal al archivo y lo "pulsa" para iniciar la descarga
        const url = URL.createObjectURL(archivo);
        const enlace = document.createElement('a');
        enlace.href = url;
        enlace.download = `${this.actual.clave}.${formato}`;
        enlace.click();
        URL.revokeObjectURL(url);
      },
      error: () => this.error.set('No se pudo descargar el archivo'),
    });
  }
}
