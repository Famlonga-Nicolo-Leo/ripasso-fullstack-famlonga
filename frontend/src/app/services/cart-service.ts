import { Injectable } from '@angular/core';
import type { Gioco } from './prodotto';

@Injectable({ providedIn: 'root' })
export class CartService {
  giochi: Gioco[] = [];

  aggiungi(p: Gioco) { this.giochi.push(p); }
  get totale() {
    return this.giochi.reduce((s, p) => s + p.prezzo_ivato, 0);
  }
  svuota() { this.giochi = []; }
}