import { Component ,OnInit} from '@angular/core';
import { Parfum } from '../model/parfum.model';
import { Marque } from '../model/marque.model';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { ParfumService } from '../services/parfum.service';

@Component({
  selector: 'app-recherche-par-marque',
  standalone: true,
  imports: [CommonModule,FormsModule],
  templateUrl: './recherche-par-marque.component.html',
  styles: ``
})
export class RechercheParMarqueComponent implements OnInit{
  parfums  : Parfum[]=[];
  IdMarque! : number;
  marques : Marque[]=[];
  constructor(private parfumService:ParfumService ) {
    }
  ngOnInit(): void {
    this.parfumService.listeMarques().
    subscribe(marqs => {this.marques = marqs._embedded.marques;
    console.log(marqs);
    });
  }
  onChange() {
    this.parfumService.rechercherParMarque(this.IdMarque).
    subscribe(parfs =>{this.parfums=parfs});
    }

}
