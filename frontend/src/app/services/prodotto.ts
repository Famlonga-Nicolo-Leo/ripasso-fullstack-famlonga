TypeScript
import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { Prodotto } from '../models/prodotto.model';

@Injectable({ providedIn: 'root' })
export class ProdottoService {
  private http = inject(HttpClient);
  private url = '/api/prodotti';

  getProdotti(): Observable<Prodotto[]> {
    return this.http.get<Prodotto[]>(this.url);
  }
}

