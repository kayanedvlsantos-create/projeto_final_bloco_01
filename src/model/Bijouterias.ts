import { Produtos } from "./Produtos";

export class Bijouterias extends Produtos {

    private _joia: number;

    constructor(id: number, tipo: number, tamanho: string, preco: number, estoque: number, joia: number) {
        super(id, tipo, tamanho, preco, estoque);
        this._joia = joia;
    }

    public get joia() {
        return this._joia;
    }

    public set joia(joia: number) {
        this._joia = joia;
    }

    public visualizar(): void {

        let joia: string = "";

        switch (this._joia) {
            case 1:
                joia = "Colar";
                break;
            case 2:
                joia = "Pulseira";
                break;
            case 3:
                joia = "Brincos";
                break;
            default:
                joia = "Tipo de joia não definido!";
        }

        super.visualizar();
        console.log("Tipo de joia: " + joia);
    }
}