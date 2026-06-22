import { Movie } from './movie.model';

export interface Director {
  pkDirector: number;
  name: string;
  age?: number | null;
  active?: boolean | null;
  movies?: (Movie | null)[] | null;
}