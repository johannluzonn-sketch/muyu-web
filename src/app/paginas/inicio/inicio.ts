import { Component, signal } from '@angular/core';
import { RouterLink } from '@angular/router';

interface Linea {
  id: string;
  posicion: 'izq' | 'centro' | 'der';
  nombre: string;
  descripcion: string;
  imagen: string;
}

@Component({
  imports: [RouterLink],
  selector: 'app-inicio',
  styleUrl: './inicio.css',
  templateUrl: './inicio.html',
})
export class Inicio {
  readonly lineas: Linea[] = [
    { id: 'altura', posicion: 'izq', nombre: 'Altura andina',
      descripcion: 'Café cultivado en las alturas de los Andes ecuatorianos, molido y listo para tu cafetera.',
      imagen: '/img/bolsa-altura-andina.svg' },
    { id: 'intag', posicion: 'centro', nombre: 'Selva de Intag',
      descripcion: 'Café en grano del valle de Intag, en Imbabura, entre bosques nublados.',
      imagen: '/img/bolsa-selva-intag.svg' },
    { id: 'fuerza', posicion: 'der', nombre: 'Fuerza ecuatoriana',
      descripcion: 'La selección de la casa: el carácter de todo el Ecuador en cada taza.',
      imagen: '/img/bolsa-fuerza-ecuatoriana.svg' },
  ];

  // Línea sobre la que está el mouse (o el foco del teclado). null = ninguna.
  readonly activa = signal<Linea | null>(null);

  activar(linea: Linea) { this.activa.set(linea); }
  limpiar() { this.activa.set(null); }
}

