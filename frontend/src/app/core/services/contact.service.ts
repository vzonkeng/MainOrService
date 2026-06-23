import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { ContactRequest } from '../models/contact-request.model';

@Injectable({ providedIn: 'root' })
export class ContactService {
  private http = inject(HttpClient);
  private apiUrl = 'http://localhost:8080/api/contact';

  submit(request: ContactRequest): Observable<ContactRequest> {
    return this.http.post<ContactRequest>(this.apiUrl, request);
  }
}
