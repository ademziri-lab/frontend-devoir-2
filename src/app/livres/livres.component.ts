import { CommonModule } from '@angular/common';
import { Component, OnInit } from '@angular/core';
import { Livre } from '../model/livre.model';
import { LivreService } from '../services/livre.service';
import { RouterLink } from '@angular/router';
import { AuthService } from '../services/auth.service';


@Component({
  selector: 'app-livres',
  standalone: true,
  imports: [CommonModule,RouterLink],
  templateUrl: './livres.component.html',
})
export class LivresComponent  {

  livres!: Livre[];
  

  constructor(private livreService: LivreService,public authService: AuthService) { 
    //this.livres = livreService.listeLivres();
   
  }

  ngOnInit(): void {
    this.livreService.listeLivres().subscribe(livres => {
      console.log(livres);
      this.livres = livres;
    });


  }

  

 
  

  supprimerLivre(livre: Livre){
    let conf = confirm("Etes-vous sûr ?");
    if (conf)
      this.livreService.supprimerLivre(livre.idLivre).subscribe(() => {
        console.log("Livre supprimé");
        this.livres = this.livres.filter(l => l.idLivre != livre.idLivre);
      });
  }
    


}



