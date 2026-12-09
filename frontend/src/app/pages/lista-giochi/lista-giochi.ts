import { Component, OnInit, inject, signal } from '@angular/core';
import { CurrencyPipe } from '@angular/common';
import { RouterLink } from '@angular/router';
import { GiocoService } from '../../services/gioco-service';
import type { Gioco } from '../../services/prodotto';
import { CartService } from '../../services/cart-service';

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