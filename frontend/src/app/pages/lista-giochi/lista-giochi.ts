import { Component, OnInit, inject, signal } from '@angular/core';
import { CurrencyPipe } from '@angular/common';
import { RouterLink } from '@angular/router';
import { GiocoService } from '../services/gioco-service'; // Controlla se il percorso è ../services/ o ../../services/
import { Gioco } from '../models/gioco'; // Controlla il percorso del tuo modello Gioco
import { CartService } from '/workspaces/Ripasso-angular-esame-di-maturita/frontend/src/app/services/cart-service.ts'; // <-- assicurati che il percorso sia giusto!
@Component({
  selector: 'app-lista-giochi',
  imports: [RouterLink, CurrencyPipe],
  styleUrl: './lista-giochi.css',
  templateUrl: './lista-giochi.html'
})
export class ListaGiochi implements OnInit {
  cart = inject(CartService);
  private service = inject(GiocoService);
  giochi = signal<Gioco[]>([]);
  loading = signal(true);
  errore = signal('');

  ngOnInit() {
    this.service.getGiochi().subscribe({
      next: dati => { 
        this.giochi.set(dati); 
        this.loading.set(false); 
      },
      error: err => { 
        this.errore.set('Errore ' + err.status);
        this.loading.set(false); 
      }
    });
  }
}