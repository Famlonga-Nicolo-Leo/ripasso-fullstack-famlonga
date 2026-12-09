imports: [FormsModule, CurrencyPipe], …
export class Carrello {
  cart = inject(CartService);
  private service = inject(GiocoService);
  cliente = '';
  esito = signal('');

  conferma() {
    this.service.creaOrdine({
        cliente: this.cliente,
        totale: this.cart.totale,
        giochi: this.cart.giochi.map(p => p.id)  // solo gli id
      })
      .subscribe({
        next: r => { this.esito.set('Ordine n. ' + r.id);
                     this.cart.svuota(); },
        error: e => this.esito.set('Errore ' + e.status)
      });
  }
}