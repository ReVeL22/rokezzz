import { Injectable } from '@angular/core';
import { Observable, of, throwError } from 'rxjs';
import { delay } from 'rxjs/operators';
import { ContactFormData } from '../models/contact.model';
import { TrainingType } from '../models/booking.model';

@Injectable({
  providedIn: 'root'
})
export class BookingService {

  getBookedDates(): Observable<Date[]> {
    const booked = [
      new Date(2025, 10, 25),
      new Date(2025, 10, 27),
      new Date(2025, 10, 30)
    ];
    return of(booked).pipe(delay(1000));
  }

  sendSignForm(data: ContactFormData): Observable<any> {
    console.log('Dane wysyłane do API (mock):', data);

    const shouldFail = Math.random() < 0.2;
    if (shouldFail) {
      return throwError(() => new Error('Symulowany błąd serwera')).pipe(delay(1000));
    }

    return of({ success: true, message: 'Formularz wysłany!' }).pipe(delay(1000));
  }

  getTrainingTypes(): Observable<TrainingType[]> {
    const types: TrainingType[] = [
      { id: 1, name: 'Trening siłowy' },
      { id: 2, name: 'Trening funkcjonalny' },
      { id: 3, name: 'Trening cardio' }
    ];
    return of(types).pipe(delay(1000));
  }
}
