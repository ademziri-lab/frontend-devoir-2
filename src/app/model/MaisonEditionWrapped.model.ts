import { MaisonEdition } from "./MaisonEdition.model"; 
export class MaisonEditionWrapped {
    _embedded!: {
        maisonEditions: MaisonEdition[];

    };
}