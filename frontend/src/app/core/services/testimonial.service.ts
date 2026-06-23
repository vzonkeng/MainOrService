import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Testimonial } from '../models/testimonial.model';

@Injectable({ providedIn: 'root' })
export class TestimonialService {
  private http    = inject(HttpClient);
  private baseUrl = 'http://localhost:8080/api/testimonials';

  getAll() {
    return this.http.get<Testimonial[]>(this.baseUrl);
  }

  submit(data: Pick<Testimonial, 'authorName' | 'role' | 'message' | 'rating'>) {
    return this.http.post<Testimonial>(this.baseUrl, data);
  }
}
