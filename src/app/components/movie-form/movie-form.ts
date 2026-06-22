import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ReactiveFormsModule, FormBuilder, FormGroup, Validators } from '@angular/forms';
import { ActivatedRoute, Router } from '@angular/router';
import { MovieService } from '../../services/movie';
import { DirectorService } from '../../services/director';
import { Movie } from '../../../models/movie.model';
import { Director } from '../../../models/directos.model';

@Component({
  selector: 'app-movie-form',
  imports: [CommonModule, ReactiveFormsModule],
  templateUrl: './movie-form.html',
  styleUrl: './movie-form.css',
})
export class MovieForm implements OnInit {
  form: FormGroup;
  directors: Director[] = [];
  isEditMode = false;
  movieId: number | null = null;

  constructor(
    private fb: FormBuilder,
    private movieService: MovieService,
    private directorService: DirectorService,
    private route: ActivatedRoute,
    private router: Router
  ) {
    this.form = this.fb.group({
      name: ['', Validators.required],
      gender: [''],
      duration: [''],
      fkDirector: [null]
    });
  }

  ngOnInit(): void {
    this.directorService.getDirectors().subscribe({
      next: (data) => this.directors = data,
      error: (err) => console.error('Error al cargar directores:', err)
    });

    const idParam = this.route.snapshot.paramMap.get('id');
    if (idParam) {
      this.isEditMode = true;
      this.movieId = Number(idParam);

      this.movieService.getMovie(this.movieId).subscribe({
        next: (movie) => {
          this.form.patchValue({
            name: movie.name,
            gender: movie.gender,
            duration: movie.duration,
            fkDirector: movie.fkDirector
          });
        },
        error: (err) => console.error('Error al cargar película:', err)
      });
    }
  }

  onSubmit(): void {
    if (this.form.invalid) return;

    const formValue = this.form.value;
   const movieData: Movie = {
  pkMovies: this.movieId ?? 0,
  name: formValue.name,
  gender: formValue.gender || null,
  duration: formValue.duration || null,
  fkDirector: formValue.fkDirector
};

    if (this.isEditMode && this.movieId !== null) {
      this.movieService.updateMovie(this.movieId, movieData).subscribe({
        next: () => this.router.navigate(['/']),
        error: (err) => console.error('Error al actualizar:', err)
      });
    } else {
      this.movieService.createMovie(movieData).subscribe({
        next: () => this.router.navigate(['/']),
        error: (err) => console.error('Error al crear:', err)
      });
    }
  }

  cancel(): void {
    this.router.navigate(['/']);
  }
}