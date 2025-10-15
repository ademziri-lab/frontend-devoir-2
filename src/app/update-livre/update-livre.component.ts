import { Component, OnInit } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { LivreService } from '../services/livre.service';
import { Livre } from '../model/livre.model';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { MaisonEdition } from '../model/MaisonEdition.model';

@Component({
  selector: 'app-update-livre',
  standalone: true,
  imports: [FormsModule,CommonModule],
  templateUrl: './update-livre.component.html',
  styles: ``
})
export class UpdateLivreComponent implements OnInit {

  currentLivre =  new Livre();
  maisonEditions! : MaisonEdition[];
  updatedIdMaison! : number;




  constructor(private activatedRoute : ActivatedRoute,
    private router: Router,
    private livreService: LivreService) {
      


     }

  ngOnInit(): void {
    this.livreService.listeMaisonEditions().subscribe(maisonEditions => {
      
      this.maisonEditions = maisonEditions._embedded.maisonEditions;
    });

    this.livreService.consulterLivre(this.activatedRoute.snapshot.params['id']).subscribe(livre => {
      
      this.currentLivre = livre;
      this.updatedIdMaison= this.currentLivre.maisonEdition?.idMaison!;
    });
 




    this.livreService.consulterLivre(this.activatedRoute.snapshot.params['id']).subscribe(livre => {
      this.currentLivre = livre;
      
    });


  
  }

  updateLivre() {
    this.currentLivre.maisonEdition = this.maisonEditions.find(m => m.idMaison == this.updatedIdMaison)!;
    this.livreService.updateLivre(this.currentLivre).subscribe(livre => {
      
      this.router.navigate(['livres']);
    });
    
  }

  

}
