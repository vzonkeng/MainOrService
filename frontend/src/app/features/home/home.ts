import { Component, OnInit, inject, signal } from '@angular/core';
import { RouterLink } from '@angular/router';
import { CommonModule } from '@angular/common';
import { ReactiveFormsModule, FormBuilder, Validators } from '@angular/forms';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatButtonModule } from '@angular/material/button';
import { MatSnackBar } from '@angular/material/snack-bar';
import { TestimonialService } from '../../core/services/testimonial.service';
import { Testimonial } from '../../core/models/testimonial.model';

@Component({
  selector: 'app-home',
  imports: [
    RouterLink,
    CommonModule,
    ReactiveFormsModule,
    MatFormFieldModule,
    MatInputModule,
    MatButtonModule,
  ],
  templateUrl: './home.html',
  styleUrl: './home.scss'
})
export class HomeComponent implements OnInit {
  private fb                 = inject(FormBuilder);
  private testimonialService = inject(TestimonialService);
  private snack              = inject(MatSnackBar);

  testimonials   = signal<Testimonial[]>([]);
  loading        = signal(true);
  showForm       = signal(false);
  sending        = signal(false);
  selectedRating = signal(0);
  hoveredRating  = signal(0);

  readonly starRange = [1, 2, 3, 4, 5];

  form = this.fb.group({
    authorName: ['', [Validators.required, Validators.minLength(2)]],
    role:       [''],
    message:    ['', [Validators.required, Validators.minLength(10)]],
  });

  services = [
    { icon: 'home',            title: 'Résidentiel',    desc: 'Appartements, maisons, copropriétés — un intérieur impeccable qui vous ressemble.',          color: '#D4AF37' },
    { icon: 'business',        title: 'Commercial',     desc: 'Bureaux, commerces, entrepôts — un environnement de travail sain et productif.',             color: '#2563EB' },
    { icon: 'hotel',           title: 'Hôtellerie',     desc: 'Chambres, espaces communs, conférences — l\'excellence au service de vos clients.',          color: '#D4AF37' },
    { icon: 'school',          title: 'Écoles & Publics', desc: 'Établissements scolaires, mairies, lieux culturels — hygiène et sécurité avant tout.',    color: '#2563EB' },
  ];

  stats = [
    { value: '500+',  label: 'Clients satisfaits' },
    { value: '8+',    label: 'Années d\'expérience' },
    { value: '1200+', label: 'Projets réalisés' },
    { value: '100%',  label: 'Satisfaction garantie' },
  ];

  features = [
    { icon: 'verified', title: 'Professionnalisme',      desc: 'Équipe formée, certifiée et engagée envers les plus hauts standards de qualité.' },
    { icon: 'eco',      title: 'Produits Écologiques',   desc: 'Nous utilisons exclusivement des produits respectueux de l\'environnement et certifiés.' },
    { icon: 'schedule', title: 'Flexibilité Totale',     desc: 'Interventions selon votre planning, y compris le week-end et en dehors des heures de bureau.' },
  ];

  ngOnInit() {
    this.loadTestimonials();
  }

  loadTestimonials() {
    this.loading.set(true);
    this.testimonialService.getAll().subscribe({
      next: (list) => { this.testimonials.set(list); this.loading.set(false); },
      error: ()     => this.loading.set(false),
    });
  }

  setRating(n: number) {
    this.selectedRating.set(n);
  }

  submitTestimonial() {
    if (this.selectedRating() === 0) {
      this.snack.open('Veuillez sélectionner une note en étoiles.', 'OK', { duration: 3000 });
      return;
    }
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      this.snack.open('Veuillez remplir les champs obligatoires.', 'OK', { duration: 3000 });
      return;
    }
    this.sending.set(true);
    const v = this.form.getRawValue();
    this.testimonialService.submit({
      authorName: v.authorName!,
      role:       v.role || undefined,
      message:    v.message!,
      rating:     this.selectedRating(),
    }).subscribe({
      next: (created) => {
        this.testimonials.update(list => [created, ...list]);
        this.form.reset();
        this.selectedRating.set(0);
        this.showForm.set(false);
        this.sending.set(false);
        this.snack.open('✓ Merci pour votre témoignage !', 'Fermer', { duration: 4000, panelClass: 'snack-success' });
      },
      error: () => {
        this.sending.set(false);
        this.snack.open('Erreur serveur. Vérifiez que le backend est démarré.', 'Fermer', { duration: 5000 });
      },
    });
  }

  cancelForm() {
    this.form.reset();
    this.selectedRating.set(0);
    this.hoveredRating.set(0);
    this.showForm.set(false);
  }

  stars(n: number) { return Array(n).fill(0); }

  getError(field: string): string {
    const ctrl = this.form.get(field);
    if (!ctrl?.touched || ctrl.valid) return '';
    if (ctrl.hasError('required'))  return 'Ce champ est obligatoire';
    if (ctrl.hasError('minlength')) return `Minimum ${ctrl.errors?.['minlength'].requiredLength} caractères`;
    return '';
  }
}
