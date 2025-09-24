import { Routes } from '@angular/router';

export const routes: Routes = [
  {
    path: '',
    loadComponent: () => import('../user/user.component').then(m=>m.UserComponent),
    pathMatch: 'full'
  },
  {
    path: 'user',
    loadComponent: () => import('../user/user.component').then(m=>m.UserComponent)
  },
  {
    path: 'details',
    loadComponent: () => import('../details/details.component').then(m => m.DetailsComponent),
  },
  {
    path: '**',
   loadComponent: () => import('../user/user.component').then(m=>m.UserComponent)
  }
];
