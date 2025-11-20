import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { MatGridListModule } from '@angular/material/grid-list';
import { MatCardModule } from '@angular/material/card';

@Component({
  selector: 'app-gallery',
  imports: [CommonModule, MatGridListModule, MatCardModule],
  templateUrl: './gallery.html',
  styleUrl: './gallery.scss',
})
export class Gallery {
  galleryImages = [
    { id: 1, path: '/images/karolina-before.jpg'},
    { id: 2, path: '/images/karolina-after.jpg'},
    { id: 3, path: '/images/paulina-before.jpg'},
    { id: 4, path: '/images/paulina-after.jpg'},
    { id: 5, path: '/images/sylwia-before.jpg'},
    { id: 6, path: '/images/sylwia-after.jpg'},
  ];
}
