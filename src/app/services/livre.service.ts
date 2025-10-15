import { Injectable } from '@angular/core';
import { Livre } from '../model/livre.model';
import { MaisonEdition } from '../model/MaisonEdition.model';
import { Observable } from 'rxjs'; 
import { HttpClient, HttpHeaders } from '@angular/common/http'; 
import { apiURL } from '../config';
import { environment } from '../../environments/environment';
import { MaisonEditionWrapped } from '../model/MaisonEditionWrapped.model';
import { AuthService } from './auth.service';


const httpOptions = { 
headers: new HttpHeaders( {'Content-Type': 'application/json'} ) 
};
@Injectable({
  providedIn: 'root'
})
export class LivreService {
  apiURL: string = 'http://localhost:8084/livres/api'; 
  apiURLMaison: string = 'http://localhost:8084/livres/maisons';

  livres!: Livre[];
  livre!: Livre;
  maisonEditions!: MaisonEdition[];
  //maisonEditions! : MaisonEdition[];

  

  constructor(private http: HttpClient,private authService: AuthService) { 
  }

  listeLivres(): Observable<Livre[]> {
      
return this.http.get<Livre[]>(apiURL+"/all");     


  }



   ajouterLivre(livre: Livre): Observable<Livre> {
     let jwt = this.authService.getToken(); 
      jwt = "Bearer "+jwt; 
      let httpHeaders = new HttpHeaders({"Authorization":jwt})  
   return this.http.post<Livre>(apiURL+"/addlivre", livre, {headers:httpHeaders}); 
   }

supprimerLivre(id: number) {
  const url = `${apiURL}/dellivre/${id}`; 
        let jwt = this.authService.getToken(); 
        jwt = "Bearer "+jwt; 
        let httpHeaders = new HttpHeaders({"Authorization":jwt})  
          return this.http.delete(url,  {headers:httpHeaders}); 
  
  }

 consulterLivre(id: number): Observable<Livre> {
  const url = `${apiURL}/getbyid/${id}`; 
          let jwt = this.authService.getToken(); 
          jwt = "Bearer "+jwt; 
          let httpHeaders = new HttpHeaders({"Authorization":jwt})  
            return this.http.get<Livre>(url,{headers:httpHeaders}); 
}

  updateLivre(livre: Livre): Observable<Livre> {
 let jwt = this.authService.getToken(); 
          jwt = "Bearer "+jwt; 
          let httpHeaders = new HttpHeaders({"Authorization":jwt})  
   return this.http.put<Livre>(apiURL+"/updatelivre", livre, {headers:httpHeaders});   }
   
  listeMaisonEditions(): Observable<MaisonEditionWrapped> {
let jwt = this.authService.getToken(); 
jwt = "Bearer "+jwt; 
let httpHeaders = new HttpHeaders({"Authorization":jwt}) 
return  this.http.get<MaisonEditionWrapped>(this.apiURLMaison,{headers:httpHeaders} ); }

  rechercherParMaisonEdition(idMaison: number):Observable<Livre[]> {
   const url = `${apiURL}/livresmaison/${idMaison}`; 
return this.http.get<Livre[]>(url);;
  }

  rechercherParTitre(titre: string): Observable<Livre[]> {
    const url = `${apiURL}/livresByTitre/${titre}`; 
return this.http.get<Livre[]>(url); 
  }

ajouterMaisonEdition(maison:MaisonEdition):Observable<MaisonEdition>{
return this.http.post<MaisonEdition>(this.apiURLMaison, maison, httpOptions);

}




}
