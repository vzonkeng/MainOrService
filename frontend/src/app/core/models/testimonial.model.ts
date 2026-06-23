export interface Testimonial {
  id?: number;
  authorName: string;
  role?: string;
  message: string;
  rating: number;
  approved?: boolean;
  createdAt?: string;
}
