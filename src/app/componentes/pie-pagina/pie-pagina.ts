import { Component, inject } from '@angular/core';
import { toSignal } from '@angular/core/rxjs-interop';
import { NavigationEnd, Router, RouterLink } from '@angular/router';
import { filter, map } from 'rxjs';

@Component({
  imports: [RouterLink],
  selector: 'app-pie-pagina',
  styleUrl: './pie-pagina.css',
  templateUrl: './pie-pagina.html',
})
export class PiePagina {
  private router = inject(Router);
  readonly anio = new Date().getFullYear();

  // Se oculta en las rutas que declaran data: { piePagina: false } (login y registro)
  readonly visible = toSignal(
    this.router.events.pipe(
      filter(e => e instanceof NavigationEnd),
      map(() => {
        let ruta = this.router.routerState.snapshot.root;
        while (ruta.firstChild) ruta = ruta.firstChild;
        return ruta.data['piePagina'] !== false;
      }),
    ),
    { initialValue: true },
  );
}

