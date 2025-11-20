import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { MatCardModule } from '@angular/material/card';
import { MatDividerModule } from '@angular/material/divider';

@Component({
  selector: 'app-about',
  imports: [CommonModule, MatCardModule, MatDividerModule],
  templateUrl: './about.html',
  styleUrl: './about.scss',
})
export class About {
  skills = [
    { id: 1, skill: 'Trening siłowy i funkcjonalny'},
    { id: 2, skill: 'Planowanie diet i suplementacji'},
    { id: 3, skill: 'Motywacja i wsparcie klientów'},
    { id: 4, skill: 'Przemiany sylwetki „przed i po”'},
    { id: 5, skill: 'Certyfikowany trener personalny'}
  ];
}
