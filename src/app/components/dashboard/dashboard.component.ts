import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { AuthService } from '../../services/auth.service';
import { EntryService } from '../../services/entry.service';
import { Entry } from '../../models/entry.model';

@Component({
  selector: 'app-dashboard',
  templateUrl: './dashboard.component.html',
  styleUrls: ['./dashboard.component.css']
})
export class DashboardComponent implements OnInit {

  entries: Entry[] = [];
  isLoading = true;
  errorMessage = '';
  deleteSuccessId: number | null = null;

  modalOpen = false;
  modalImageSrc = '';
  modalImageAlt = ''

  detailModalOpen = false;
  selectedEntry: Entry | null = null;

  constructor(
    public authService: AuthService,
    private entryService: EntryService,
    private router: Router
  ) {}

  ngOnInit(): void {
    this.loadEntries();
  }

  loadEntries(): void {
    this.isLoading = true;
    this.entryService.getMyEntries().subscribe({
      next: (data) => {
        this.entries = data;
        this.isLoading = false;
      },
      error: () => {
        this.errorMessage = 'Failed to load entries.';
        this.isLoading = false;
      }
    });
  }

  deleteEntry(id: number): void {
    this.entryService.deleteEntry(id).subscribe({
      next: () => {
        this.entries = this.entries.filter(e => e.id !== id);
        this.deleteSuccessId = id;
        setTimeout(() => this.deleteSuccessId = null, 2000);
      },
      error: () => this.errorMessage = 'Failed to delete entry.'
    });
  }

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

  goToNewEntry(): void {
    this.router.navigate(['/new-entry']);
  }

  openImage(entry: Entry): void {
    if (!entry.imageBase64 || !entry.imageType) return;
    this.modalImageSrc = this.getImageSrc(entry);
    this.modalImageAlt = entry.description;
    this.modalOpen = true;
  }

  closeModal(): void {
    this.modalOpen = false;
    this.modalImageSrc = '';
    this.modalImageAlt = '';
  }

  viewEntry(Entry: Entry): void {
    this.selectedEntry = Entry;
    this.detailModalOpen = true;
  }

  closeDetailModal(): void {
    this.detailModalOpen = false;
    this.selectedEntry = null;
  }
}