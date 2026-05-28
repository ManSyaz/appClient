import { Component } from '@angular/core';
import { Router } from '@angular/router';
import { EntryService } from '../../services/entry.service';

@Component({
  selector: 'app-entry-form',
  templateUrl: './entry-form.component.html',
  styleUrls: ['./entry-form.component.css']
})
export class EntryFormComponent {

  entryDate: string = new Date().toISOString().split('T')[0];
  description: string = '';
  imageBase64: string | null = null;
  imageType: string | null = null;
  imagePreview: string | null = null;
  isLoading = false;
  errorMessage = '';
  successMessage = '';

  constructor(private entryService: EntryService, private router: Router) {}

  onImageSelected(event: Event): void {
    const input = event.target as HTMLInputElement;
    const file = input.files?.[0];
    if (!file) return;

    if (!file.type.startsWith('image/')) {
      this.errorMessage = 'Please select a valid image file.';
      return;
    }

    if (file.size > 5 * 1024 * 1024) {
      this.errorMessage = 'Image must be under 5MB.';
      return;
    }

    this.imageType = file.type;
    const reader = new FileReader();
    reader.onload = (e) => {
      const result = e.target?.result as string;
      this.imagePreview = result;
      this.imageBase64 = result.split(',')[1];
    };
    reader.readAsDataURL(file);
  }

  removeImage(): void {
    this.imageBase64 = null;
    this.imageType = null;
    this.imagePreview = null;
  }

  onSubmit(): void {
    this.errorMessage = '';
    this.successMessage = '';

    if (!this.entryDate) {
      this.errorMessage = 'Please select a date.';
      return;
    }

    if (!this.description.trim()) {
      this.errorMessage = 'Please enter a description.';
      return;
    }

    this.isLoading = true;

    this.entryService.createEntry({
      entryDate: this.entryDate,
      description: this.description.trim(),
      imageBase64: this.imageBase64 ?? undefined,
      imageType: this.imageType ?? undefined
    }).subscribe({
      next: () => {
        this.successMessage = 'Entry created successfully!';
        setTimeout(() => this.router.navigate(['/dashboard']), 1200);
      },
      error: () => {
        this.errorMessage = 'Failed to create entry. Please try again.';
        this.isLoading = false;
      }
    });
  }

  goBack(): void {
    this.router.navigate(['/dashboard']);
  }
}