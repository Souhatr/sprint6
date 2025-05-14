import { Injectable } from '@angular/core';
import { Parfum } from '../model/parfum.model';
import { Marque } from '../model/marque.model';
import { Observable } from 'rxjs';
import { HttpClient, HttpHeaders } from '@angular/common/http';
import { MarqueWrapper } from '../model/MarqueWrapper.model';
import { AuthService } from './auth.service';
const httpOptions = {
  headers: new HttpHeaders({ 'Content-Type': 'application/json' })
};

@Injectable({
  providedIn: 'root'
})
export class ParfumService {

  /*parfums !: Parfum[]; 
  marques!:Marque[];*/
  //parfum:Parfum;
  apiURL: string = 'http://localhost:2626/parfums/api';
  apiURLMarq: string = 'http://localhost:2626/parfums/marq';
  constructor(private http: HttpClient, private authService: AuthService) {

    /*this.parfums = [{idParfum : 1, nomParfum : "Sauvage", prixParfum : 300, dateCreation : new Date("01/14/2015"),marque:{idMarque:1,nomMarque:"Dior"}},
      {idParfum : 2, nomParfum : "Bleu chanel", prixParfum : 600, dateCreation : new Date("12/17/2010"),marque:{idMarque:2,nomMarque:"Chanel"}},
      {idParfum : 3, nomParfum :"Miss Dior", prixParfum: 200, dateCreation : new Date("02/20/2021"),marque:{idMarque:1,nomMarque:"Dior"}}
       ];*/
  }
  listeParfums(): Observable<Parfum[]> {
    return this.http.get<Parfum[]>(this.apiURL + "/all");
  }
  ajouterParfum(parf: Parfum): Observable<Parfum> {
    return this.http.post<Parfum>(this.apiURL + "/addparf", parf);
  }
  supprimerParfum(id: number) {
    const url = `${this.apiURL}/delparf/${id}`;
    return this.http.delete(url);
  }
  consulterParfum(id: number): Observable<Parfum> {
    const url = `${this.apiURL}/getbyid/${id}`;
    return this.http.get<Parfum>(url);
  }
  updateParfum(parf: Parfum): Observable<Parfum> {
    return this.http.put<Parfum>(this.apiURL + "/updateparf", parf);
  }
  listeMarques(): Observable<MarqueWrapper> {
    return this.http.get<MarqueWrapper>(this.apiURLMarq);
  }
  /*consulterMarque(id:number): Marque{
   return this.marques.find(marq => marq.idMarque == id)!;;
   }
*/
  rechercherParMarque(idMarque: number): Observable<Parfum[]> {
    const url = `${this.apiURL}/parfsmarq/${idMarque}`;
    return this.http.get<Parfum[]>(url);
  }
  rechercherParNom(nom: string): Observable<Parfum[]> {
    const url = `${this.apiURL}/parfsByName/${nom}`;
    return this.http.get<Parfum[]>(url);
  }
  ajouterMarque(marq: Marque): Observable<Marque> {
    return this.http.post<Marque>(this.apiURLMarq, marq, httpOptions);
  }
}
