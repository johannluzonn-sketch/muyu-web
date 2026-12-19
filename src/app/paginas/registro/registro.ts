import { Component, inject, signal } from '@angular/core';
import { AbstractControl, FormControl, FormGroup, ReactiveFormsModule, ValidationErrors, Validators } from '@angular/forms';
import { Router, RouterLink } from '@angular/router';
import { HttpErrorResponse } from '@angular/common/http';
import { switchMap } from 'rxjs';
import { Auth } from '../../servicios/auth';

// Validador del grupo: la confirmación debe ser igual a la contraseña
function coinciden(grupo: AbstractControl): ValidationErrors | null {
  return grupo.get('password')?.value === grupo.get('confirmar')?.value ? null : { noCoinciden: true };
}

@Component({
  imports: [ReactiveFormsModule, RouterLink],
  selector: 'app-registro',
  styleUrl: '../login/login.css',   // mismos estilos que el login
  templateUrl: './registro.html',
})
export class Registro {
  private auth = inject(Auth);
  private router = inject(Router);

  readonly error = signal('');
  readonly enviando = signal(false);

  readonly form = new FormGroup(
    {
      nombre: new FormControl('', { nonNullable: true, validators: [Validators.required, Validators.minLength(3), Validators.maxLength(100)] }),
      email: new FormControl('', { nonNullable: true, validators: [Validators.required, Validators.email] }),
      password: new FormControl('', { nonNullable: true, validators: [Validators.required, Validators.minLength(8)] }),
      confirmar: new FormControl('', { nonNullable: true, validators: [Validators.required] }),
    },
    { validators: coinciden },
  );

  get nombre() { return this.form.controls.nombre; }
  get email() { return this.form.controls.email; }
  get password() { return this.form.controls.password; }
  get confirmar() { return this.form.controls.confirmar; }

  crear() {
    this.error.set('');
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    const { nombre, email, password } = this.form.getRawValue();
    this.enviando.set(true);
    // Registra y, si sale bien, inicia sesión automáticamente
    this.auth.registro(nombre.trim(), email.trim(), password).pipe(
      switchMap(() => this.auth.login(email.trim(), password)),
    ).subscribe({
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
}

