import { Component, OnInit } from '@angular/core';
import { LivreService } from '../services/livre.service';
import { MaisonEdition } from '../model/MaisonEdition.model';
import { UpdateMaisonComponent } from "../update-maison/update-maison.component";
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-liste-maison-editions',
  standalone: true,
  imports: [UpdateMaisonComponent,CommonModule],
  templateUrl: './liste-maison-editions.component.html',
  styles: ``
})
export class ListeMaisonEditionsComponent implements OnInit {

maison!: MaisonEdition;


  maisonEdition!: MaisonEdition[];

  ajout:boolean=true; 
  updatedmaison:MaisonEdition = {"idMaison": null, "nomMaison": ""};
  constructor(private livreService: LivreService

  ) { }

  ngOnInit(): void {

    this.livreService.listeMaisonEditions().subscribe(maisonEdition => {
      this.maisonEdition = maisonEdition._embedded.maisonEditions;
      console.log(maisonEdition);
    });

    this.chargerMaisonEditions();

  }

  chargerMaisonEditions(){
    this.livreService.listeMaisonEditions().
    subscribe(maisonEdition => {this.maisonEdition = maisonEdition._embedded.maisonEditions;
      console.log(maisonEdition);
    })
  }

  maisonEditionUpdated(maison:MaisonEdition){
    console.log("maison d'edition recu ",maison);
    this.livreService.ajouterMaisonEdition(maison).
    subscribe(()=> this.chargerMaisonEditions() );
  }

  updatemaison(maison:MaisonEdition){
    this.updatedmaison=maison;
    this.ajout=false;



  }

  


}
