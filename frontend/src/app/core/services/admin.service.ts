import { Injectable, inject } from '@angular/core';
import { HttpClient, HttpHeaders } from '@angular/common/http';
import { Observable, tap } from 'rxjs';
import { ContactRequest, RequestStatus } from '../models/contact-request.model';

@Injectable({ providedIn: 'root' })
export class AdminService {
  private http = inject(HttpClient);
  private apiUrl = 'http://localhost:8080/api/admin';

  login(username: string, password: string): Observable<{ token: string }> {
    return this.http.post<{ token: string }>(`${this.apiUrl}/login`, { username, password }).pipe(
      tap(res => localStorage.setItem('admin_token', res.token))
    );
  }

  logout(): void {
    localStorage.removeItem('admin_token');
  }

  isLoggedIn(): boolean {
    return !!localStorage.getItem('admin_token');
  }

  getToken(): string | null {
    return localStorage.getItem('admin_token');
  }

  private headers(): HttpHeaders {
    return new HttpHeaders({ Authorization: `Bearer ${this.getToken()}` });
  }

  getAllRequests(): Observable<ContactRequest[]> {
    return this.http.get<ContactRequest[]>(`${this.apiUrl}/requests`, { headers: this.headers() });
  }

  updateStatus(id: number, status: RequestStatus): Observable<ContactRequest> {
    return this.http.patch<ContactRequest>(`${this.apiUrl}/requests/${id}/status`, { status }, { headers: this.headers() });
  }

  deleteRequest(id: number): Observable<void> {
    return this.http.delete<void>(`${this.apiUrl}/requests/${id}`, { headers: this.headers() });
  }
}
