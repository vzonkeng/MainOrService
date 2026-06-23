import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-about',
  imports: [RouterLink, CommonModule],
  templateUrl: './about.html',
  styleUrl: './about.scss'
})
export class AboutComponent {
  values = [
    { icon: 'star', title: 'Excellence', desc: 'Chaque prestation est réalisée au plus haut standard de qualité, sans compromis.' },
    { icon: 'handshake', title: 'Confiance', desc: 'Relations durables basées sur la transparence, la ponctualité et le respect.' },
    { icon: 'eco', title: 'Responsabilité', desc: 'Engagement fort envers l\'environnement et l\'utilisation de produits écologiques.' },
    { icon: 'diversity_3', title: 'Équipe', desc: 'Une équipe soudée, formée et passionnée qui fait la différence chaque jour.' },
  ];

  team = [
    { name: 'La Gérante', role: 'Fondatrice & Directrice', initial: 'M' },
    { name: 'Chef d\'équipe', role: 'Responsable Opérations', initial: 'T' },
    { name: 'Expert Hôtellerie', role: 'Spécialiste Secteur Hôtelier', initial: 'S' },
  ];
}
