import { Component, EventEmitter, Input, OnInit, Output, output } from '@angular/core';
import { MaisonEdition } from '../model/MaisonEdition.model';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-update-maison',
  standalone: true,
  imports: [CommonModule,FormsModule],
  templateUrl: './update-maison.component.html',
  styles: ``
})
export class UpdateMaisonComponent implements OnInit {
  @Input()
  maisonEdition!: MaisonEdition;

  @Input() 
ajout!:boolean;

  @Output()
  maisonEditionUpdated = new EventEmitter<MaisonEdition>();


  constructor() { }

  ngOnInit(): void {
    console.log("ngOnInit du composant updateMaison",this.maisonEdition);

  }

  saveMaisonEdition(){ 
    this.maisonEditionUpdated.emit(this.maisonEdition);

} 

 
}
