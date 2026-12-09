import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import type { Gioco } from './prodotto';

@Injectable({ providedIn: 'root' })
export class GiocoService {
  private http = inject(HttpClient);
  private url = '/api/prodotti';

  getGiochi(): Observable<Gioco[]> {
    return this.http.get<Gioco[]>(this.url);
  }
  creaOrdine(ordine: { cliente: string; totale: number; prodotti: number[] }) {
    return this.http.post<{ id: number }>('/api/ordini', ordine);
  }
  getGioco(id: number): Observable<Gioco> {
    return this.http.get<Gioco>(`${this.url}/${id}`);
  }

  // creaOrdine(...) lo aggiungerai nella sezione 8
}