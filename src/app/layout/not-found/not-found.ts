import { Component } from '@angular/core';
import { MatButton, MatButtonModule } from "@angular/material/button";
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-not-found',
    imports: [
      MatButton,
      RouterLink,
      MatButtonModule
    ],
  templateUrl: './not-found.html',
  styleUrl: './not-found.scss',
})
export class NotFound {

}
