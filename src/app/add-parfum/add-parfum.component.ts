import { Component,OnInit } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Parfum } from '../model/parfum.model';
import { ParfumService } from '../services/parfum.service';
import { Router } from '@angular/router';
import { Marque } from '../model/marque.model';

@Component({
  selector: 'app-add-parfum',
  standalone: true,
  imports: [FormsModule],
  templateUrl: './add-parfum.component.html',
  styleUrl: './add-parfum.component.css'
})
export class AddParfumComponent  implements OnInit {
  marques!:Marque[];
  newIdMarque!:number;
  newMarque!:Marque;
  newParfum = new Parfum();
  constructor(private parfumService: ParfumService,private route:Router) { }
  ngOnInit():void{
    //this.marques = this.parfumService.listeMarques();
    this.parfumService.listeMarques().
    subscribe(parfs=>{
      console.log(parfs);
      this.marques=parfs._embedded.marques;
    })
    }
  addParfum(){
    //console.log(this.newParfum);
    this.newParfum.marque=this.marques.find(marq => marq.idMarque== this.newIdMarque)!;
    this.parfumService.ajouterParfum(this.newParfum)
    .subscribe(parf=> {
      console.log(parf);
    this.route.navigate(['parfums']);
  });
}
}
