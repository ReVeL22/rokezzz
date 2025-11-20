import { Component, HostListener } from '@angular/core';
import { CommonModule } from '@angular/common';
import { MatCardModule } from '@angular/material/card';
import { MatGridListModule } from '@angular/material/grid-list';
import { Transformation } from '../../core/models/transform.model';

@Component({
  selector: 'app-transform',
  imports: [CommonModule,
    MatCardModule,
    MatGridListModule],
  templateUrl: './transform.html',
  styleUrl: './transform.scss',
})
export class Transform {
  cols = 3;

  transformations: Transformation[] = [
    {
      name: 'Karolina',
      before: '/images/karolina-before.jpg',
      after: '/images/karolina-after.jpg',
      description: '12 tygodni transformacji, utrata 8 kg'
    },
    {
      name: 'Sylwia',
      before: '/images/sylwia-before.jpg',
      after: '/images/sylwia-after.jpg',
      description: 'Zmiana sylwetki po 10 tygodniach'
    },
    {
      name: 'Paulina',
      before: '/images/paulina-before.jpg',
      after: '/images/paulina-after.jpg',
      description: 'Utrata tkanki tłuszczowej i wzrost mięśni'
    },
  ];

  constructor() {
    this.updateCols(window.innerWidth);
  }

  @HostListener('window:resize', ['$event'])
  onResize(event: any) {
    this.updateCols(event.target.innerWidth);
  }

  private updateCols(width: number) {
    if (width <= 900) {
      this.cols = 1;
    } else if (width <= 1200) {
      this.cols = 2;
    } else {
      this.cols = 3;
    }
  }
}
