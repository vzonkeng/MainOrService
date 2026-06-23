import { Component, inject, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ReactiveFormsModule, FormBuilder, Validators } from '@angular/forms';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatIconModule } from '@angular/material/icon';
import { Router, RouterLink } from '@angular/router';
import { AdminService } from '../../../core/services/admin.service';

@Component({
  selector: 'app-admin-login',
  imports: [CommonModule, ReactiveFormsModule, MatFormFieldModule, MatInputModule, MatIconModule, RouterLink],
  templateUrl: './admin-login.html',
  styleUrl: './admin-login.scss'
})
export class AdminLoginComponent {
  private fb     = inject(FormBuilder);
  private admin  = inject(AdminService);
  private router = inject(Router);

  loading = signal(false);
  error   = signal('');
  showPwd = signal(false);

  form = this.fb.nonNullable.group({
    username: ['', Validators.required],
    password: ['', Validators.required],
  });

  togglePwd() { this.showPwd.update(v => !v); }

  login() {
    if (this.form.invalid) { this.form.markAllAsTouched(); return; }
    this.loading.set(true);
    this.error.set('');
    const { username, password } = this.form.getRawValue();
    this.admin.login(username, password).subscribe({
      next: () => this.router.navigate(['/admin/dashboard']),
      error: () => {
        this.loading.set(false);
        this.error.set('Identifiants incorrects. Veuillez réessayer.');
      },
    });
  }
}
