import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-services-page',
  imports: [RouterLink, CommonModule],
  templateUrl: './services-page.html',
  styleUrl: './services-page.scss'
})
export class ServicesPageComponent {
  services = [
    {
      id: 'residential',
      icon: 'home',
      title: 'Nettoyage Résidentiel',
      subtitle: 'Votre maison mérite le meilleur',
      desc: 'Nous prenons soin de votre intérieur avec des produits certifiés et une équipe dédiée. De l\'entretien régulier aux grands ménages ponctuels, chaque prestation est réalisée avec soin et professionnalisme.',
      features: [
        'Nettoyage complet d\'appartements et maisons',
        'Grand ménage de printemps',
        'Nettoyage de fin de bail',
        'Entretien hebdomadaire / bi-mensuel',
        'Nettoyage de vitres et volets',
        'Désinfection et assainissement',
      ],
      image: 'assets/images/service-residential.jpg',
    },
    {
      id: 'commercial',
      icon: 'business',
      title: 'Nettoyage Commercial',
      subtitle: 'Un environnement de travail sain et productif',
      desc: 'Bureaux, commerces, entrepôts, showrooms — nous assurons la propreté de vos locaux professionnels avec discrétion et efficacité, aux horaires qui vous conviennent.',
      features: [
        'Nettoyage de bureaux et open spaces',
        'Entretien de surfaces vitrées',
        'Nettoyage de sanitaires et kitchenettes',
        'Vidage et nettoyage des corbeilles',
        'Dépoussiérage mobilier et équipements',
        'Nettoyage haute pression des extérieurs',
      ],
      image: 'assets/images/service-commercial.jpg',
    },
    {
      id: 'hotel',
      icon: 'hotel',
      title: 'Nettoyage Hôtelier',
      subtitle: 'L\'excellence au service de l\'hospitalité',
      desc: 'Nous comprenons les exigences du secteur hôtelier. Nos équipes garantissent une propreté irréprochable dans les chambres, espaces communs et salles de conférence pour offrir la meilleure expérience à vos clients.',
      features: [
        'Nettoyage et remise en état des chambres',
        'Nettoyage des espaces communs et lobby',
        'Préparation des salles de conférence',
        'Blanchisserie et repassage',
        'Nettoyage des cuisines professionnelles',
        'Désinfection complète selon normes HACCP',
      ],
      image: 'assets/images/service-hotel.jpg',
    },
    {
      id: 'school',
      icon: 'school',
      title: 'Écoles & Institutions',
      subtitle: 'Hygiène et sécurité pour nos enfants',
      desc: 'Les établissements scolaires et publics nécessitent un niveau d\'hygiène irréprochable. Nous intervenons avec des produits adaptés et des protocoles stricts pour assurer la sécurité des occupants.',
      features: [
        'Nettoyage des classes et couloirs',
        'Désinfection des sanitaires scolaires',
        'Entretien des réfectoires et cuisines',
        'Nettoyage des gymnases et salles de sport',
        'Entretien des espaces administratifs',
        'Nettoyage périodique approfondi pendant les vacances',
      ],
      image: 'assets/images/service-school.jpg',
    },
    {
      id: 'public',
      icon: 'account_balance',
      title: 'Espaces Publics',
      subtitle: 'Des lieux publics accueillants et sains',
      desc: 'Mairies, bibliothèques, centres culturels, gares — nous assurons la propreté des espaces publics avec des équipes formées aux normes spécifiques de ces environnements très fréquentés.',
      features: [
        'Nettoyage des halls et espaces d\'accueil',
        'Entretien des sols et surfaces',
        'Nettoyage des sanitaires publics',
        'Collecte et tri des déchets',
        'Nettoyage haute pression des façades',
        'Entretien des espaces verts adjacents',
      ],
      image: 'assets/images/service-public.jpg',
    },
  ];
}
