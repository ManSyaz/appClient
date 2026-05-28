import { Component, Input, Output, EventEmitter, HostListener } from '@angular/core';

@Component({
  selector: 'app-image-modal',
  templateUrl: './image-modal.component.html',
  styleUrls: ['./image-modal.component.css']
})
export class ImageModalComponent {

  @Input() imageSrc: string = '';
  @Input() imageAlt: string = '';
  @Input() isOpen: boolean = false;
  @Output() closed = new EventEmitter<void>();

  // ← Listen for Escape key globally
  @HostListener('document:keydown.escape')
  onEscapeKey(): void {
    if (this.isOpen) this.close();
  }

  close(): void {
    this.closed.emit();
  }

  onBackdropClick(event: MouseEvent): void {
    // Backdrop click closes — stopPropagation on modal-box prevents this firing inside
    this.close();
  }
}