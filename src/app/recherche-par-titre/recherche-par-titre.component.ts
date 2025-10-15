import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Livre } from '../model/livre.model';
import { LivreService } from '../services/livre.service';

@Component({
  selector: 'app-recherche-par-titre',
  standalone: true,
  imports: [FormsModule,CommonModule],
  templateUrl: './recherche-par-titre.component.html',
  styles: ``
})
export class RechercheParTitreComponent {

  titreLivre!: string;
  Livres!: Livre[];
  allLivres!: Livre[];
  searchTerm!: string;

  constructor(private livreService: LivreService) {

   }

   ngOnInit(): void {
    this.livreService.listeLivres().subscribe(livres => {
      console.log(livres);
      this.allLivres = livres;
    });

    

  }

  onKeyUp(filterText: string) {
    this.Livres = this.allLivres.filter(item => 
      item.titre.toLowerCase().includes(filterText) 
    )
   
  }



  rechercherLivres() {
    if (this.titreLivre)
    this.livreService.rechercherParTitre(this.titreLivre).subscribe(livres => {
    console.log(livres);
      this.Livres = livres;});

      else 

      this.livreService.listeLivres().subscribe(livres => {
      console.log(livres);
      this.Livres = livres;
    });


      
   


  }

}
