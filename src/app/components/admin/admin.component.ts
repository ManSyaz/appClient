import { Component, OnInit } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { AuthService } from '../../services/auth.service';
import { EntryService } from '../../services/entry.service';
import { Entry } from '../../models/entry.model';

interface AdminUser {
  id: number;
  username: string;
  email: string;
  role: string;
  createdAt: string;
}

@Component({
  selector: 'app-admin',
  templateUrl: './admin.component.html',
  styleUrls: ['./admin.component.css']
})
export class AdminComponent implements OnInit {

  activeTab: 'entries' | 'users' = 'entries';

  // Entries
  entries: Entry[] = [];
  entriesLoading = true;
  entriesError = '';

  // Users
  users: AdminUser[] = [];
  usersLoading = true;
  usersError = '';

  successMessage = '';

  modalOpen = false;
  modalImageSrc = '';
  modalImageAlt = '';

  detailModalOpen = false;
  selectedEntry: Entry | null = null;

  private usersApiUrl = 'http://localhost:5012/api/users';

  constructor(
    private http: HttpClient,
    private entryService: EntryService,
    public authService: AuthService
  ) {}

  ngOnInit(): void {
    this.loadEntries();
    this.loadUsers();
  }

  // ── Entries ────────────────────────────────────────────────────────────────
  loadEntries(): void {
    this.entriesLoading = true;
    this.entryService.getAllEntries().subscribe({
      next: (data) => {
        this.entries = data;
        this.entriesLoading = false;
      },
      error: () => {
        this.entriesError = 'Failed to load entries.';
        this.entriesLoading = false;
      }
    });
  }

  softDeleteEntry(id: number): void {
    if (!confirm('Soft delete this entry?')) return;
    this.entryService.deleteEntry(id).subscribe({
      next: () => {
        this.entries = this.entries.filter(e => e.id !== id);
        this.showSuccess('Entry soft deleted successfully.');
      },
      error: () => this.entriesError = 'Failed to delete entry.'
    });
  }

  // ── Users ──────────────────────────────────────────────────────────────────
  loadUsers(): void {
    this.usersLoading = true;
    this.http.get<AdminUser[]>(this.usersApiUrl).subscribe({
      next: (data) => {
        this.users = data;
        this.usersLoading = false;
      },
      error: () => {
        this.usersError = 'Failed to load users.';
        this.usersLoading = false;
      }
    });
  }

  softDeleteUser(id: number, username: string): void {
    if (!confirm(`Deactivate user "${username}"? They will no longer be able to log in.`)) return;
    this.http.delete(`${this.usersApiUrl}/${id}`).subscribe({
      next: () => {
        this.users = this.users.filter(u => u.id !== id);
        this.showSuccess(`User "${username}" has been deactivated.`);
      },
      error: () => this.usersError = 'Failed to deactivate user.'
    });
  }

  // ── Helpers ────────────────────────────────────────────────────────────────
  getImageSrc(entry: Entry): string {
    if (!entry.imageBase64 || !entry.imageType) return '';
    return `data:${entry.imageType};base64,${entry.imageBase64}`;
  }

  formatDate(date: string | Date): string {
    const dateObj = typeof date === 'string' ? new Date(date) : date;
    return dateObj.toLocaleDateString('en-GB', {
      day: 'numeric', month: 'short', year: 'numeric'
    });
  }

  getRoleBadgeClass(role: string): string {
    return role === 'Admin' ? 'badge-admin' : 'badge-user';
  }

  showSuccess(msg: string): void {
    this.successMessage = msg;
    setTimeout(() => this.successMessage = '', 3000);
  }

  openImage(entry: Entry): void {
    if(!entry.imageBase64 || !entry.imageType) return;
    this.modalImageSrc = this.getImageSrc(entry);
    this.modalImageAlt = entry.description;
    this.modalOpen = true;
  }

  closeModal(): void {
    this.modalOpen = false;
    this.modalImageSrc = '';
    this.modalImageAlt = '';
  }

  viewEntry(entry: Entry): void {
    this.selectedEntry = entry;
    this.detailModalOpen = true;
  }

  closeDetailModal(): void {
    this.detailModalOpen = false;
    this.selectedEntry = null;
  }

  get totalEntries(): number { return this.entries.length; }
  get totalUsers(): number { return this.users.length; }
  get totalAdmins(): number { return this.users.filter(u => u.role === 'Admin').length; }
}