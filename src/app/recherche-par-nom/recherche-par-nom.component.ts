import { CommonModule } from '@angular/common';
import { Component, OnInit } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Parfum } from '../model/parfum.model';
import { ParfumService } from '../services/parfum.service';
@Component({
  selector: 'app-recherche-par-nom',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './recherche-par-nom.component.html',
  styles: ``
})
export class RechercheParNomComponent implements OnInit {
  parfums!: Parfum[];
  nomParfum!: string;
  constructor(private parfumService: ParfumService) { }
  ngOnInit(): void {
    this.parfumService.listeParfums().subscribe(parfs => {
      console.log(parfs);
      this.parfums = parfs;
    });
  }
  rechercherParfs() {
    this.parfumService.rechercherParNom(this.nomParfum).
      subscribe(parfs => {
        console.log("parfums"+parfs);
        this.parfums = parfs;
      });
  }

}
