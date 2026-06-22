import { Director } from './directos.model';

export interface Movie {
  pkMovies: number;
  name: string;
  gender?: string | null;
  duration?: string | null;
  fkDirector?: number | null;
  director?: Director | null;
}