import { Component, inject, signal } from '@angular/core';
import { FormControl, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { Router, RouterLink } from '@angular/router';
import { HttpErrorResponse } from '@angular/common/http';
import { Auth } from '../../servicios/auth';

@Component({
  imports: [ReactiveFormsModule, RouterLink],
  selector: 'app-login',
  styleUrl: './login.css',
  templateUrl: './login.html',
})
export class Login {
  private auth = inject(Auth);
  private router = inject(Router);

  readonly error = signal('');
  readonly enviando = signal(false);

  readonly form = new FormGroup({
    email: new FormControl('', { nonNullable: true, validators: [Validators.required, Validators.email] }),
    password: new FormControl('', { nonNullable: true, validators: [Validators.required] }),
  });

  get email() { return this.form.controls.email; }
  get password() { return this.form.controls.password; }

  ingresar() {
    this.error.set('');
    if (this.form.invalid) {
      this.form.markAllAsTouched();   // muestra los errores de todos los campos
      return;
    }
    const { email, password } = this.form.getRawValue();
    this.enviando.set(true);
    this.auth.login(email.trim(), password).subscribe({
      next: respuesta => {
        this.auth.guardar(respuesta);
        this.router.navigateByUrl('/catalogo');
      },
      error: (e: HttpErrorResponse) => {
        this.error.set(e.error?.error ?? 'No hay conexión con la API');
        this.enviando.set(false);
      },
    });
  }

  ocultarNavbar() {
    return false;
  }
}
