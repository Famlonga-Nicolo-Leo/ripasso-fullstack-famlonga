import { Component, OnInit, inject, signal } from '@angular/core';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { CurrencyPipe } from '@angular/common';
import { GiocoService } from '../services/gioco-service'; // controlla il percorso
import { Gioco } from '../models/gioco'; // controlla il percorso
import { CartService } from '/workspaces/Ripasso-angular-esame-di-maturita/frontend/src/app/services/cart-service.ts'; // <-- assicurati che il percorso sia giusto!

@Component({
  imports: [RouterLink, CurrencyPipe],
  selector: 'app-dettaglio-gioco',
  styleUrl: './dettaglio-gioco.css',
  templateUrl: './dettaglio-gioco.html',
})
export class DettaglioGioco implements OnInit {
  cart = inject(CartService);
  private route = inject(ActivatedRoute);
  private service = inject(GiocoService);

  gioco = signal<Gioco | null>(null);
  loading = signal(true);
  errore = signal('');

  ngOnInit() {
    // Legge l'id dall'URL (es. /gioco/3 -> "3") e lo converte in numero
    const id = Number(this.route.snapshot.paramMap.get('id'));

    this.service.getGioco(id).subscribe({
      next: dati => {
        this.gioco.set(dati);
        this.loading.set(false);
      },
      error: err => {
        this.errore.set(err.status === 404 ? 'Gioco non trovato' : 'Errore ' + err.status);
        this.loading.set(false);
      }
    });
  }
}