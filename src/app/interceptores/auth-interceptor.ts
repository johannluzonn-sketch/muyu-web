import { HttpInterceptorFn, HttpErrorResponse} from '@angular/common/http';
import { Auth } from '../servicios/auth';
import { catchError, throwError } from 'rxjs';
import { inject } from '@angular/core';
import { Router } from '@angular/router';


export const authInterceptor: HttpInterceptorFn = (req, next) => {
  const auth = inject(Auth);
  const router = inject(Router);
  const token = auth.token();

  // 1. Si hay sesión, mandamos una copia de la petición con el token
  const peticion = token
    ? req.clone({ setHeaders: { Authorization: `Bearer ${token}` } })
    : req;

  // 2. Si la API responde 401 (token vencido o falso), cerramos la sesión
  return next(peticion).pipe(
    catchError((e: HttpErrorResponse) => {
      if (e.status === 401 && token) {
        auth.salir();
        router.navigateByUrl('/login');
      }
      return throwError(() => e);
    }),
  );
};
