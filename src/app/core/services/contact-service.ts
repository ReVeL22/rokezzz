import { Injectable } from '@angular/core';
import { Observable, of, throwError } from 'rxjs';
import { delay } from 'rxjs/operators';
import { ContactFormData } from '../models/contact.model';

@Injectable({
  providedIn: 'root'
})
export class ContactService {

  constructor() {}

  sendContactForm(data: ContactFormData): Observable<any> {
    console.log('Dane wysyłane do API (mock):', data);

    const shouldFail = Math.random() < 0.2; //
    if (shouldFail) {
      return throwError(() => new Error('Symulowany błąd serwera')).pipe(delay(1000));
    }

    return of({ success: true, message: 'Formularz wysłany!' }).pipe(delay(1000));
  }
}
