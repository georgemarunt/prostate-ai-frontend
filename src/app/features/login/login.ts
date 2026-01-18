import { Component, inject } from '@angular/core';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { Router } from '@angular/router';
import { MatCardModule } from '@angular/material/card';
import { MatButtonModule } from '@angular/material/button';
import { MatInputModule } from '@angular/material/input';
import { MatSelectModule } from '@angular/material/select';
import {AuthService} from '../../core/services/auth.service';

@Component({
  selector: 'app-login',
  standalone: true,
  imports: [ReactiveFormsModule, MatCardModule, MatButtonModule, MatInputModule, MatSelectModule],
  templateUrl: './login.html',
  styleUrl: './login.scss',
})
export class Login {
  private fb = inject(FormBuilder);
  private auth = inject(AuthService);
  private router = inject(Router);

  loading = false;

  form = this.fb.group({
    email: ['andrei@demo.ro', [Validators.required, Validators.email]],
    rol: ['PACIENT', Validators.required],
  });

  intra() {
    if (this.form.invalid) return;
    const email = this.form.value.email!;
    const rol = this.form.value.rol! as any;

    this.loading = true;
    this.auth.login(email, rol).subscribe({
      next: (u) => {
        this.loading = false;
        const path = u.rol === 'PACIENT' ? '/pacient' : u.rol === 'MEDIC' ? '/medic' : '/admin';
        this.router.navigateByUrl(path);
      },
      error: () => (this.loading = false),
    });
  }
}
