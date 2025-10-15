import { Component, OnInit } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Livre } from '../model/livre.model';
import { LivreService } from '../services/livre.service';
import { MaisonEdition } from '../model/MaisonEdition.model';
import { Router } from '@angular/router';

@Component({
  selector: 'app-add-livre',
  standalone: true,
  imports: [FormsModule],
  templateUrl: './add-livre.component.html',
})
export class AddLivreComponent implements OnInit {
  newLivre = new Livre();
  newIdMaison! : number;
  maisonEditions! : MaisonEdition[];
  newMaisonEdition!: MaisonEdition;



  

  constructor(private livreService: LivreService,
    private router: Router
  ) { 

  }

  ngOnInit(): void {
    //this.maisonEditions = this.livreService.listeMaisonEditions();
   this.livreService.listeMaisonEditions().subscribe(maisonEditions => {
      
      this.maisonEditions = maisonEditions._embedded.maisonEditions;
    });
   
     

  }

  addLivre() {
    this.newLivre.maisonEdition = this.maisonEditions.find(m => m.idMaison == this.newIdMaison)!;
    this.livreService.ajouterLivre(this.newLivre).subscribe(livre => {
      console.log(livre);

    this.router.navigate(['livres']);
  });

}


}
