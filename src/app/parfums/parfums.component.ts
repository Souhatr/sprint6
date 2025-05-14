import { Component,OnInit} from '@angular/core';
import { CommonModule } from '@angular/common';
import { Parfum } from '../model/parfum.model';
import { ParfumService } from '../services/parfum.service';
import { RouterLink } from '@angular/router';
import { AuthService } from '../services/auth.service';
@Component({
  selector: 'app-parfums',
  standalone: true,
  imports: [CommonModule,RouterLink],
  templateUrl: './parfums.component.html',
  styleUrl: './parfums.component.css'
})
export class ParfumsComponent implements OnInit{
  parfums : Parfum[]=[]
  constructor(private parfumService:ParfumService ,public authService: AuthService) {
    //this.parfums= parfumService.listeParfums();
  }
  ngOnInit(): void {
    this.chargerParfums();
  }
  chargerParfums()
  {
    this.parfumService.listeParfums().subscribe(parfs => {
      console.log(parfs);
      this.parfums= parfs;
      });
  }
  supprimerParfum(p:Parfum)
  {
    let conf = confirm("Etes-vous sûr ?");
    if (conf)
      this.parfumService.supprimerParfum(p.idParfum).subscribe(()=>{
    console.log("parfum supprime");
    this.chargerParfums();
    });
  }

}
