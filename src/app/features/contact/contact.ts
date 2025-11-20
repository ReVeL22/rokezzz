import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { MatCardModule } from '@angular/material/card';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatButtonModule } from '@angular/material/button';
import { ContactService } from '../../core/services/contact-service';
import { ContactFormData } from '../../core/models/contact.model';
import { MatSnackBar } from '@angular/material/snack-bar';
import { MatProgressSpinnerModule } from '@angular/material/progress-spinner';

@Component({
  selector: 'app-contact',
  imports: [CommonModule,
    ReactiveFormsModule,
    MatCardModule,
    MatFormFieldModule,
    MatInputModule,
    MatButtonModule,
    MatProgressSpinnerModule],
  templateUrl: './contact.html',
  styleUrl: './contact.scss',
})
export class Contact {
  contactForm: FormGroup;
  loading = false;

  constructor(private fb: FormBuilder, private contactService: ContactService, private snackBar: MatSnackBar) {
    this.contactForm = this.fb.group({
      name: ['', Validators.required],
      email: ['', [Validators.required, Validators.email]],
      message: ['', Validators.required]
    });
  }

  onSubmit(): void {
    if (this.contactForm.valid) {
      this.loading = true;

      const data: ContactFormData = this.contactForm.value;

      this.contactService.sendContactForm(data).subscribe({
        next: () => {
          this.snackBar.open('Formularz został wysłany!', 'Zamknij', {
            duration: 9000,
            panelClass: ['snackbar-success']
          });
          this.contactForm.reset();
          this.contactForm.markAsPristine();
          this.contactForm.markAsUntouched();
        },
        error: (err) => {
          console.error(err);
          this.snackBar.open('Wystąpił błąd. Spróbuj ponownie.', 'Zamknij', {
            duration: 9000,
            panelClass: ['snackbar-error']
          });
          this.loading = false;
        },
        complete: () => {
          this.loading = false;
        }
      });
    }
  }
}
