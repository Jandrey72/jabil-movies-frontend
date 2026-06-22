import { Routes } from '@angular/router';
import { MovieList } from './components/movie-list/movie-list';
import { MovieForm } from './components/movie-form/movie-form';
import { DirectorList } from './components/director-list/director-list';
import { DirectorForm } from './components/director-form/director-form';

export const routes: Routes = [
  { path: '', component: MovieList },
  { path: 'crear', component: MovieForm },
  { path: 'editar/:id', component: MovieForm },
  { path: 'directores', component: DirectorList },
  { path: 'directores/crear', component: DirectorForm },
  { path: 'directores/editar/:id', component: DirectorForm },
];