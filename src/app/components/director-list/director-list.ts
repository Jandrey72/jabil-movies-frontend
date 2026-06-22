import { Component, OnInit, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';
import { DirectorService } from '../../services/director';
import { Director } from '../../../models/directos.model';

@Component({
  selector: 'app-director-list',
  imports: [CommonModule, RouterLink],
  templateUrl: './director-list.html',
  styleUrl: './director-list.css',
})
export class DirectorList implements OnInit {
  directors = signal<Director[]>([]);

  constructor(private directorService: DirectorService) {}

  ngOnInit(): void {
    this.directorService.getDirectors().subscribe({
      next: (data) => {
        this.directors.set(data);
      },
      error: (err) => {
        console.error('Error al cargar directores:', err);
      }
    });
  }

  deleteDirector(id: number): void {
    if (!confirm('¿Seguro que quieres eliminar este director?')) return;

    this.directorService.deleteDirector(id).subscribe({
      next: () => {
        this.directors.update(current => current.filter(d => d.pkDirector !== id));
      },
      error: (err) => {
        console.error('Error al eliminar:', err);
      }
    });
  }
}