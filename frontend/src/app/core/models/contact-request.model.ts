export interface ContactRequest {
  id?: number;
  fullName: string;
  email: string;
  phone: string;
  serviceType: ServiceType;
  message: string;
  preferredDate?: string;
  status?: RequestStatus;
  createdAt?: string;
}

export type ServiceType =
  | 'RESIDENTIAL'
  | 'COMMERCIAL'
  | 'HOTEL'
  | 'SCHOOL'
  | 'PUBLIC_SPACE'
  | 'OTHER';

export type RequestStatus = 'NEW' | 'IN_PROGRESS' | 'COMPLETED' | 'CANCELLED';

export const SERVICE_TYPE_LABELS: Record<ServiceType, string> = {
  RESIDENTIAL:  'Nettoyage Résidentiel',
  COMMERCIAL:   'Nettoyage Commercial',
  HOTEL:        'Nettoyage Hôtelier',
  SCHOOL:       'Écoles & Institutions',
  PUBLIC_SPACE: 'Espaces Publics',
  OTHER:        'Autre',
};

export const STATUS_LABELS: Record<RequestStatus, string> = {
  NEW:        'Nouveau',
  IN_PROGRESS:'En cours',
  COMPLETED:  'Traité',
  CANCELLED:  'Annulé',
};
