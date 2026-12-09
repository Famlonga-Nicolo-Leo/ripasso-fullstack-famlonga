import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { Prodotto } from '../models/prodotto.model';

export interface Gioco {
  id: number;
  nome: string;
  prezzo: number;
  prezzo_ivato: number;
}

@Injectable({ providedIn: 'root' })
export class ProdottoService {
  private http = inject(HttpClient);
  private url = '/api/prodotti';

  getProdotti(): Observable<Prodotto[]> {
    return this.http.get<Prodotto[]>(this.url);
  }
}

