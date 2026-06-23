import { Component, inject, signal, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router } from '@angular/router';
import { MatTableModule } from '@angular/material/table';
import { MatSelectModule } from '@angular/material/select';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatButtonModule } from '@angular/material/button';
import { MatChipsModule } from '@angular/material/chips';
import { MatIconModule } from '@angular/material/icon';
import { AdminService } from '../../../core/services/admin.service';
import {
  ContactRequest,
  RequestStatus,
  SERVICE_TYPE_LABELS,
  STATUS_LABELS,
} from '../../../core/models/contact-request.model';

@Component({
  selector: 'app-admin-dashboard',
  imports: [
    CommonModule,
    MatTableModule,
    MatSelectModule,
    MatFormFieldModule,
    MatButtonModule,
    MatChipsModule,
    MatIconModule,
  ],
  templateUrl: './admin-dashboard.html',
  styleUrl: './admin-dashboard.scss'
})
export class AdminDashboardComponent implements OnInit {
  private admin  = inject(AdminService);
  private router = inject(Router);

  requests  = signal<ContactRequest[]>([]);
  loading   = signal(true);
  filter    = signal<RequestStatus | 'ALL'>('ALL');

  serviceLabels = SERVICE_TYPE_LABELS;
  statusLabels  = STATUS_LABELS;

  columns = ['fullName', 'email', 'phone', 'serviceType', 'preferredDate', 'status', 'createdAt', 'actions'];

  statusOptions: { value: RequestStatus | 'ALL'; label: string }[] = [
    { value: 'ALL',         label: 'Toutes les demandes' },
    { value: 'NEW',         label: 'Nouveau' },
    { value: 'IN_PROGRESS', label: 'En cours' },
    { value: 'COMPLETED',   label: 'Traité' },
    { value: 'CANCELLED',   label: 'Annulé' },
  ];

  ngOnInit() { this.load(); }

  load() {
    this.loading.set(true);
    this.admin.getAllRequests().subscribe({
      next: data => { this.requests.set(data); this.loading.set(false); },
      error: ()   => { this.loading.set(false); },
    });
  }

  get filtered() {
    const f = this.filter();
    return f === 'ALL' ? this.requests() : this.requests().filter(r => r.status === f);
  }

  get counts() {
    const all = this.requests();
    return {
      total:       all.length,
      new:         all.filter(r => r.status === 'NEW').length,
      in_progress: all.filter(r => r.status === 'IN_PROGRESS').length,
      completed:   all.filter(r => r.status === 'COMPLETED').length,
    };
  }

  updateStatus(id: number, status: RequestStatus) {
    this.admin.updateStatus(id, status).subscribe(() => this.load());
  }

  delete(id: number) {
    if (confirm('Supprimer cette demande ?')) {
      this.admin.deleteRequest(id).subscribe(() => this.load());
    }
  }

  logout() {
    this.admin.logout();
    this.router.navigate(['/admin/login']);
  }

  getServiceLabel(serviceType?: string): string {
    return serviceType ? (this.serviceLabels as Record<string, string>)[serviceType] ?? serviceType : '—';
  }

  getStatusLabel(status?: RequestStatus): string {
    return status ? this.statusLabels[status] : '—';
  }

  statusClass(status?: RequestStatus): string {
    const map: Record<string, string> = {
      NEW: 'chip--new', IN_PROGRESS: 'chip--progress', COMPLETED: 'chip--done', CANCELLED: 'chip--cancelled'
    };
    return map[status ?? ''] ?? '';
  }
}
