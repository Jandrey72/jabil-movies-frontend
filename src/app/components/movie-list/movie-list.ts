import { Component, OnInit, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';
import { MovieService } from '../../services/movie';
import { Movie } from '../../../models/movie.model';

@Component({
  selector: 'app-movie-list',
  imports: [CommonModule, RouterLink],
  templateUrl: './movie-list.html',
  styleUrl: './movie-list.css',
})
export class MovieList implements OnInit {
  movies = signal<Movie[]>([]);

  constructor(private movieService: MovieService) {}

  ngOnInit(): void {
    this.movieService.getMovies().subscribe({
      next: (data) => {
        this.movies.set(data);
      },
      error: (err) => {
        console.error('Error al cargar películas:', err);
      }
    });
  }
  deleteMovie(id: number): void {
    if (!confirm('¿Seguro que quieres eliminar esta película?')) return;

    this.movieService.deleteMovie(id).subscribe({
      next: () => {
        this.movies.update(current => current.filter(m => m.pkMovies !== id));
      },
      error: (err) => {
        console.error('Error al eliminar:', err);
      }
    });
  }
}