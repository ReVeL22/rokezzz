import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ReactiveFormsModule, FormBuilder, Validators, FormGroup } from '@angular/forms';
import { MatCardModule } from '@angular/material/card';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatSelectModule } from '@angular/material/select';
import { MatButtonModule } from '@angular/material/button';
import { MatDatepickerModule } from '@angular/material/datepicker';
import { MatNativeDateModule } from '@angular/material/core';
import { MatIconModule } from '@angular/material/icon';
import { BookingService } from '../../core/services/booking-service';
import { MatProgressSpinnerModule } from '@angular/material/progress-spinner';
import { ContactFormData } from '../../core/models/contact.model';
import { MatSnackBar } from '@angular/material/snack-bar';
import { TrainingType } from '../../core/models/booking.model';

@Component({
  selector: 'app-sign',
  imports: [CommonModule,
    ReactiveFormsModule,
    MatCardModule,
    MatFormFieldModule,
    MatInputModule,
    MatSelectModule,
    MatButtonModule,
    MatDatepickerModule,
    MatNativeDateModule,
    MatIconModule,
    MatProgressSpinnerModule],
  templateUrl: './sign.html',
  styleUrl: './sign.scss',
})
export class Sign implements OnInit {
  signForm: FormGroup;
  bookedDates: Date[] = [];
  trainingTypes: TrainingType[] = [];
  loading = true;

  constructor(private fb: FormBuilder, private bookingService: BookingService, private snackBar: MatSnackBar) {
    this.signForm = this.fb.group({
      name: ['', Validators.required],
      email: ['', [Validators.required, Validators.email]],
      phone: ['', Validators.required],
      date: ['', Validators.required],
      time: ['', Validators.required],
      type: ['', Validators.required]
    });
  }

  ngOnInit(): void {
    this.bookingService.getBookedDates().subscribe(dates => {
      this.bookedDates = dates;
      this.loading = false;
    });

    this.bookingService.getTrainingTypes().subscribe(types => {
      this.trainingTypes = types;
    });
  }

  dateFilter = (date: Date | null): boolean => {
    if (!date) return true;
    return !this.bookedDates.some(d =>
      d.getFullYear() === date.getFullYear() &&
      d.getMonth() === date.getMonth() &&
      d.getDate() === date.getDate()
    );
  };

  onSubmit(): void {
    if (this.signForm.valid) {
      this.loading = true;

      const data: ContactFormData = this.signForm.value;

      this.bookingService.sendSignForm(data).subscribe({
        next: () => {
          this.snackBar.open('Formularz został wysłany!', 'Zamknij', {
            duration: 9000,
            panelClass: ['snackbar-success']
          });
          this.signForm.reset();
          this.signForm.markAsPristine();
          this.signForm.markAsUntouched();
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
