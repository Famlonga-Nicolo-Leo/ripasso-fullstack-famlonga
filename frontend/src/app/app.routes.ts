import { Routes } from '@angular/router';
import { ListaGiochi } from './lista-giochi/lista-giochi';         // controlla i percorsi
import { DettaglioGioco } from './dettaglio-gioco/dettaglio-gioco';
import { Carrello } from './carrello/carrello'; // (se non lo hai ancora creato nella sez. 8, commenta questa riga per non avere errori)

export const routes: Routes = [
  { path: '',          component: ListaGiochi },
  { path: 'gioco/:id', component: DettaglioGioco },
  { path: 'carrello',  component: Carrello },
  { path: '**',        redirectTo: '' }
];