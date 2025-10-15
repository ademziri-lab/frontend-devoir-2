import { MaisonEdition } from "./MaisonEdition.model";

export class Livre {
    idLivre!: number;
    titre!: string;
    auteur!: string;
    datePublication!: Date;
    prix!: number;
    maisonEdition?: MaisonEdition;


}