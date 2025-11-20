import { Routes } from '@angular/router';
import { MainPage } from './features/main-page/main-page';
import { Achievements } from './features/achievements/achievements';
import { Transform } from './features/transform/transform';
import { About } from './features/about/about';
import { Sign } from './features/sign/sign';
import { Contact } from './features/contact/contact';
import { NotFound } from './layout/not-found/not-found';

export const routes: Routes = [
  {
    path: '',
    component: MainPage,
  },
  {
    path: 'achievements',
    component: Achievements,
  },
  {
    path: 'transform',
    component: Transform
  },
  {
    path: 'gallery',
    loadComponent: () =>
      import('./features/gallery/gallery').then(c => c.Gallery)
  },
  {
    path: 'about',
    component: About
  },
  {
    path: 'sign',
    component: Sign
  },
  {
    path: 'contact',
    component: Contact
  },
  {
    path: '**',
    component: NotFound
  }
];
