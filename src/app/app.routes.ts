import { Routes } from '@angular/router';

export const routes: Routes = [
  { path: '', loadComponent: () => import('./features/home/home.component').then(m => m.HomeComponent), title: 'Society Experts | Trusted Legal & Society Consultants' },
  { path: 'about', loadComponent: () => import('./features/about/about.component').then(m => m.AboutComponent), title: 'About Us | Society Experts' },
  { path: 'contact', loadComponent: () => import('./features/contact/contact.component').then(m => m.ContactComponent), title: 'Contact Us | Society Experts' },
  { path: 'services/:slug', loadComponent: () => import('./features/services/service-detail.component').then(m => m.ServiceDetailComponent) },
  { path: '**', redirectTo: '' }
];
