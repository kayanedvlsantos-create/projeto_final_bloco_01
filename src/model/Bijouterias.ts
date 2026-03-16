import { Produtos } from "./Produtos";

export class Bijouterias extends Produtos {

    private _joia: number;

    constructor(id: number, tipo: number, tamanho: string, preco: number, estoque: number, joia: number) {
        super(id, tipo, tamanho, preco, estoque);
        this._joia = joia;
    }

    public visualizar(): void {

        let joia = "";

        switch (this._joia) {
            case 1: joia = "Colar"; break;
            case 2: joia = "Pulseira"; break;
            case 3: joia = "Brincos"; break;
        }

        super.visualizar();
        console.log("Tipo de joia: " + joia);
    }

}