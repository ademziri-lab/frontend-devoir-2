import { Component, OnInit } from '@angular/core';
import { Livre } from '../model/livre.model';
import { CommonModule } from '@angular/common';
import { MaisonEdition } from '../model/MaisonEdition.model';
import { FormsModule } from '@angular/forms';
import { LivreService } from '../services/livre.service';

@Component({
  selector: 'app-recherche-par-maison-edition',
  standalone: true,
  imports: [FormsModule, CommonModule],
  templateUrl: './recherche-par-maison-edition.component.html',
  styles: ``
})
export class RechercheParMaisonEditionComponent implements OnInit {

  livres!: Livre[];
  idMaison!: number;
  maisonEdition!: MaisonEdition[];
  constructor(private livreService : LivreService) { }

  ngOnInit(): void {

   this.livreService.listeMaisonEditions().subscribe(maisonEdition => {

    this.maisonEdition = maisonEdition._embedded.maisonEditions;
   });



  }


  onchange() {
    this.livreService.rechercherParMaisonEdition(this.idMaison).subscribe(livres => {
      this.livres = livres;
      
    });
  }





}
