import { Routes } from '@angular/router';
import { LivresComponent } from './livres/livres.component';
import { AddLivreComponent } from './add-livre/add-livre.component';
import { UpdateLivreComponent } from './update-livre/update-livre.component';
import { Component } from '@angular/core';
import { RechercheParMaisonEditionComponent } from './recherche-par-maison-edition/recherche-par-maison-edition.component';
import { RechercheParTitreComponent } from './recherche-par-titre/recherche-par-titre.component';
import { ListeMaisonEditionsComponent } from './liste-maison-editions/liste-maison-editions.component';
import { LoginComponent } from './login/login.component';
import { ForbiddenComponent } from './forbidden/forbidden.component';
import { livreGuard } from './livre.guard';
import { RegisterComponent } from './register/register.component';
import { VerifEmailComponent } from './verif-email/verif-email.component';

export const routes: Routes = [
    {path: "livres", component : LivresComponent},
    {path: "addlivre", component : AddLivreComponent,  canActivate:[livreGuard]},
    {path: "", redirectTo: "livres", pathMatch: "full"},
    {path: "updateLivre/:id", component : UpdateLivreComponent,canActivate:[livreGuard]},
    {path: "rechercheParMaisonEdition", component: RechercheParMaisonEditionComponent},
    {path: "rechercheParTitre", component: RechercheParTitreComponent},
    {path: "listeMaison", component: ListeMaisonEditionsComponent},
    {path:  'login', component: LoginComponent}, 
     {path:  'app-forbidden', component: ForbiddenComponent}, 
     {path:'register',component: RegisterComponent},
       { path: 'verifEmail', component: VerifEmailComponent }, 




    
];
