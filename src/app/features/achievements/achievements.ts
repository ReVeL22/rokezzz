import { Component, HostListener } from '@angular/core';
import { CommonModule } from '@angular/common';
import { MatCardModule } from '@angular/material/card';
import { MatGridListModule } from '@angular/material/grid-list';
import { Achievement } from '../../core/models/achievement.model';

@Component({
  selector: 'app-achievements',
    imports: [
      CommonModule,
      MatCardModule,
      MatGridListModule
    ],
  templateUrl: './achievements.html',
  styleUrl: './achievements.scss',
})
export class Achievements {
  cols = 3;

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
    } else if (width <= 1024) {
      this.cols = 2;
    } else {
      this.cols = 3;
    }
  }

  achievements: Achievement[] = [
    {
      title: 'Certyfikat Trenera Personalnego',
      description: 'Ukończony kurs trenera personalnego w 2023 roku.',
      image: '/images/certificate.jpg'
    },
    {
      title: 'Medal w zawodach sportowych',
      description: 'Złoty medal w lokalnych zawodach siłowych.',
      image: '/images/medal.jpg'
    },
    {
      title: 'Transformacja Klienta',
      description: 'Udało się pomóc klientowi w transformacji w 12 tygodni.',
      image: '/images/transform.jpg'
    },
  ];
}
