import { Component, EventEmitter, HostListener, Input, Output } from '@angular/core';
import { Entry } from 'src/app/models/entry.model';

@Component({
  selector: 'app-entry-detail-modal',
  templateUrl: './entry-detail.component.html',
  styleUrls: ['./entry-detail.component.css']
})
export class EntryDetailComponent {

  @Input() entry: Entry | null = null;
  @Input() isOpen: boolean = false;
  @Output() closed = new EventEmitter<void>();

  @HostListener('document:keydown.escape')
  onEscapeKey(): void {
    if (this.isOpen) this.close();
  }

  close(): void {
    this.closed.emit();
  }

  onBackdropClick(): void {
    this.close();
  }

  getImageSrc(): string {
    if (!this.entry || !this.entry.imageBase64 || !this.entry.imageType) return '';
    return `data:${this.entry.imageType};base64,${this.entry.imageBase64}`;
  }

  formatDate(dateStr: string | Date): string {
    const date = typeof dateStr === 'string' ? new Date(dateStr) : dateStr;
    return date.toLocaleString('en-GB', {
      weekday: 'long',
      day: 'numeric',
      month: 'long',
      year: 'numeric'
    });
  }

}
