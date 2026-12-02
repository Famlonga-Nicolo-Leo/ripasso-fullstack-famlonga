import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { Gioco } from '../models/gioco'; // <-- Controlla che il percorso punti al tuo file del modello creato nella Sez. 4!

@Injectable({ providedIn: 'root' })
export class GiocoService {
  private http = inject(HttpClient);
  private url = '/api/giochi';

  getGiochi(): Observable<Gioco[]> {
    return this.http.get<Gioco[]>(this.url);
  }
  // getGioco(id) lo aggiungerai nella sezione 7,
  // creaOrdine(...) nella sezione 8
}