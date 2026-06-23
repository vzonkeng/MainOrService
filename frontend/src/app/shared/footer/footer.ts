import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-footer',
  imports: [RouterLink, CommonModule],
  templateUrl: './footer.html',
  styleUrl: './footer.scss'
})
export class FooterComponent {
  currentYear = new Date().getFullYear();

  services = [
    'Nettoyage Résidentiel',
    'Nettoyage Commercial',
    'Nettoyage Hôtelier',
    'Écoles & Institutions',
    'Espaces Publics',
  ];

  links = [
    { label: 'Accueil',  path: '/' },
    { label: 'Services', path: '/services' },
    { label: 'À propos', path: '/about' },
    { label: 'Contact',  path: '/contact' },
  ];
}
