@Injectable({ providedIn: 'root' })
export class CartService {
  giochi: Gioco[] = [];

  aggiungi(p: Gioco) { this.giochi.push(p); }
  get totale() {
    return this.giochi.reduce((s, p) => s + p.prezzo_scontato, 0);
  }
  svuota() { this.giochi = []; }
}