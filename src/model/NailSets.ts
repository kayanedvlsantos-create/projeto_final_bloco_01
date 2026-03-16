import { Produtos } from "./Produtos";

export class NailSets extends Produtos {

    private _estilo: number;

    constructor(id: number, tipo: number, tamanho: string, preco: number, estoque: number, estilo: number) {
        super(id, tipo, tamanho, preco, estoque);
        this._estilo = estilo;
    }

    public visualizar(): void {

        let estilo = "";

        switch (this._estilo) {
            case 1: estilo = "Simples"; break;
            case 2: estilo = "Decoração 3D"; break;
        }

        super.visualizar();
        console.log("Estilo do Nail Set: " + estilo);
    }

}