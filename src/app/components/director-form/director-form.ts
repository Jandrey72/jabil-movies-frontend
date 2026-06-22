import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ReactiveFormsModule, FormBuilder, FormGroup, Validators } from '@angular/forms';
import { ActivatedRoute, Router } from '@angular/router';
import { DirectorService } from '../../services/director';
import { Director } from '../../../models/directos.model';

@Component({
  selector: 'app-director-form',
  imports: [CommonModule, ReactiveFormsModule],
  templateUrl: './director-form.html',
  styleUrl: './director-form.css',
})
export class DirectorForm implements OnInit {
  form: FormGroup;
  isEditMode = false;
  directorId: number | null = null;

  constructor(
    private fb: FormBuilder,
    private directorService: DirectorService,
    private route: ActivatedRoute,
    private router: Router
  ) {
    this.form = this.fb.group({
      name: ['', Validators.required],
      age: [null],
      active: [true]
    });
  }

  ngOnInit(): void {
    const idParam = this.route.snapshot.paramMap.get('id');
    if (idParam) {
      this.isEditMode = true;
      this.directorId = Number(idParam);

      this.directorService.getDirector(this.directorId).subscribe({
        next: (director) => {
          this.form.patchValue({
            name: director.name,
            age: director.age,
            active: director.active
          });
        },
        error: (err) => console.error('Error al cargar director:', err)
      });
    }
  }

  onSubmit(): void {
    if (this.form.invalid) return;

    const formValue = this.form.value;
    const directorData: Director = {
      pkDirector: this.directorId ?? 0,
      name: formValue.name,
      age: formValue.age || null,
      active: formValue.active
    };

    if (this.isEditMode && this.directorId !== null) {
      this.directorService.updateDirector(this.directorId, directorData).subscribe({
        next: () => this.router.navigate(['/directores']),
        error: (err) => console.error('Error al actualizar:', err)
      });
    } else {
      this.directorService.createDirector(directorData).subscribe({
        next: () => this.router.navigate(['/directores']),
        error: (err) => console.error('Error al crear:', err)
      });
    }
  }

  cancel(): void {
    this.router.navigate(['/directores']);
  }
} 