import { Component, OnInit } from '@angular/core';
import { Parfum } from '../model/parfum.model';
import { ActivatedRoute, Router } from '@angular/router';
import { ParfumService } from '../services/parfum.service';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { Marque } from '../model/marque.model';

@Component({
  selector: 'app-update-parfum',
  standalone: true,
  imports: [FormsModule, CommonModule],
  templateUrl: './update-parfum.component.html',
  styles: ``
})
export class UpdateParfumComponent implements OnInit {
  marques!:Marque[];
  updatedMarqueId!:number|null;
  currentParfum = new Parfum();
  constructor(private activatedRoute: ActivatedRoute,private route:Router,private parfumService: ParfumService) { }
  ngOnInit() :void{
    // console.log(this.route.snapshot.params.id);
    this.parfumService.listeMarques().
    subscribe(marqs=>{
      console.log(marqs);
      this.marques=marqs._embedded.marques;
    });
    this.parfumService.consulterParfum(this.activatedRoute.snapshot.params['id']).
    subscribe(parf=>{this.currentParfum=parf;
       this.updatedMarqueId=this.currentParfum.marque.idMarque
    });
    //this.updatedMarqueId=this.currentParfum.marque.idMarque;
    
  }
  updateParfum() { 
    this.currentParfum.marque=this.marques.
    find(marq=>marq.idMarque==this.updatedMarqueId)!;
    this.parfumService.updateParfum(this.currentParfum).subscribe(parf=>{
      this.route.navigate(['parfums']);

    });
  }

}
