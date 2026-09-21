// types/pagination.ts

export interface PaginationLink {
  url: string | null;
  label: string;
  active: boolean;
}

/**
 * Respuesta estándar de ->paginate() en Laravel.
 * T es el tipo del recurso (Compra, Equipo, etc.).
 */
export interface PaginatedResponse<T> {
  data: T[];
  current_page: number;
  first_page_url: string;
  from: number | null;
  last_page: number;
  last_page_url: string;
  links: PaginationLink[];
  next_page_url: string | null;
  path: string;
  per_page: number;
  prev_page_url: string | null;
  to: number | null;
  total: number;
}