import { Component,OnInit } from '@angular/core';
import { Marque } from '../model/marque.model';
import { ParfumService } from '../services/parfum.service';
import { UpdateMarqueComponent } from "../update-marque/update-marque.component";
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-liste-marques',
  standalone: true,
  imports: [CommonModule,UpdateMarqueComponent],
  templateUrl: './liste-marques.component.html',
  styles: ``
})
export class ListeMarquesComponent implements OnInit{
  marques!: Marque[];
  ajout:boolean=true;
  updatedMarq:Marque = {"idMarque":null,"nomMarque":""};
  constructor(private parfumService:ParfumService ) {
  }
  ngOnInit(): void {
  this.parfumService.listeMarques().
  subscribe(marqs=> {this.marques = marqs._embedded.marques;
  console.log(marqs);
  });
  }
  marqueUpdated(marq: Marque) {
    console.log("marq updated event", marq);
    this.parfumService.ajouterMarque(marq).
    subscribe(() => this.chargerMarques());
  }
  chargerMarques()
  {
    this.parfumService.listeMarques().
    subscribe(marqs=>{this.marques=marqs._embedded.marques;
      console.log(marqs);
    });
  }
  updateMarq(marq: Marque) {
    this.updatedMarq=marq;
    this.ajout=false;
  }

}
