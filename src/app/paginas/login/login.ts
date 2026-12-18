import { Component,inject,signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { RouterLink } from '@angular/router';
import { HttpErrorResponse } from '@angular/common/http';
import { Auth } from '../../servicios/auth';
@Component({
  imports: [FormsModule, RouterLink],
  selector: 'app-login',
  styleUrl: './login.css',
  templateUrl: './login.html',
})
export class Login {

  private auth = inject(Auth);
  private router = inject(Router);

  email = '';
  password = '';
  readonly error = signal('');

  ingresar() {
    this.error.set('');
    this.auth.login(this.email, this.password).subscribe({
      next: respuesta => {
        this.auth.guardar(respuesta);           // 200: guardamos el token
        this.router.navigateByUrl('/catalogo');
      },
      error: (e: HttpErrorResponse) => {
        // la API responde { error: 'Email o clave incorrectos' }
        this.error.set(e.error?.error ?? 'No hay conexión con la API');
      },
    });
  }
  ocultarNavbar() {
    return false;
  }
}
