import { Component, inject, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ReactiveFormsModule, FormBuilder, Validators } from '@angular/forms';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatSelectModule } from '@angular/material/select';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { MatDatepickerModule } from '@angular/material/datepicker';
import { MatNativeDateModule } from '@angular/material/core';
import { MatSnackBar } from '@angular/material/snack-bar';
import { ContactService } from '../../core/services/contact.service';
import { SERVICE_TYPE_LABELS, ServiceType } from '../../core/models/contact-request.model';

@Component({
  selector: 'app-contact',
  imports: [
    CommonModule,
    ReactiveFormsModule,
    MatFormFieldModule,
    MatInputModule,
    MatSelectModule,
    MatButtonModule,
    MatIconModule,
    MatDatepickerModule,
    MatNativeDateModule,
  ],
  templateUrl: './contact.html',
  styleUrl: './contact.scss'
})
export class ContactComponent {
  private fb      = inject(FormBuilder);
  private contact = inject(ContactService);
  private snack   = inject(MatSnackBar);

  sending  = signal(false);
  sent     = signal(false);

  minDate = new Date();

  serviceTypes = Object.entries(SERVICE_TYPE_LABELS).map(([value, label]) => ({ value, label }));

  form = this.fb.group({
    fullName:      ['', [Validators.required, Validators.minLength(3)]],
    email:         ['', [Validators.required, Validators.email]],
    phone:         ['', [Validators.required, Validators.pattern(/^[+\d\s\-()]{7,20}$/)]],
    serviceType:   ['' as ServiceType, Validators.required],
    preferredDate: [null as Date | null],
    message:       ['', [Validators.required, Validators.minLength(20)]],
  });

  submit() {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.sending.set(true);
    const raw = this.form.getRawValue();
    const payload = {
      ...raw,
      preferredDate: raw.preferredDate
        ? (raw.preferredDate as Date).toISOString().split('T')[0]
        : undefined,
    };
    this.contact.submit(payload as any).subscribe({
      next: () => {
        this.sending.set(false);
        this.sent.set(true);
        this.snack.open('✓ Votre demande a été envoyée avec succès !', 'Fermer', {
          duration: 5000,
          panelClass: 'snack-success',
        });
        this.form.reset();
      },
      error: () => {
        this.sending.set(false);
        this.snack.open('Une erreur est survenue. Veuillez réessayer.', 'Fermer', {
          duration: 5000,
          panelClass: 'snack-error',
        });
      },
    });
  }

  getError(field: string): string {
    const ctrl = this.form.get(field);
    if (!ctrl?.touched || ctrl.valid) return '';
    if (ctrl.hasError('required'))   return 'Ce champ est obligatoire';
    if (ctrl.hasError('email'))      return 'Adresse email invalide';
    if (ctrl.hasError('minlength'))  return `Minimum ${ctrl.errors?.['minlength'].requiredLength} caractères`;
    if (ctrl.hasError('pattern'))    return 'Numéro de téléphone invalide';
    return 'Valeur invalide';
  }
}
