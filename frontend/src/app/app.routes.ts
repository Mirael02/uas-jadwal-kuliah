
import { Routes } from '@angular/router';

export const routes: Routes = [
  // HALAMAN ADMIN
  {
    path: 'admin/jadwal',
    loadComponent: () =>
      import('./pages/admin/jadwal/jadwal/jadwal.component')
        .then(m => m.JadwalComponent)
  },
  {
    path: 'tes-admin',
    loadComponent: () =>
      import('./pages/admin/jadwal/jadwal/jadwal.component')
        .then(m => m.JadwalComponent)
  },

  // HALAMAN PUBLIK
  {
    path: '',
    loadComponent: () =>
      import('./layouts/public-layout/public-layout.component')
        .then(m => m.PublicLayoutComponent),
    children: [
      {
        path: '',
        redirectTo: 'jadwal-page',
        pathMatch: 'full'
      },
      {
        path: 'jadwal-page',
        loadComponent: () =>
          import('./pages/public/jadwal-page/jadwal-page.component')
            .then(m => m.JadwalPageComponent)
      },
      {
        path: 'jadwal/:id',
        loadComponent: () =>
          import('./pages/public/jadwal-detail/jadwal-detail.component')
            .then(m => m.JadwalDetailComponent)
      }
    ]
  },

  // JIKA URL TIDAK DITEMUKAN
  {
    path: '**',
    redirectTo: 'jadwal-page'
  }
];
