import { Produtos } from "./Produtos";

export class Roupas extends Produtos {

    private _categoria: number;

    constructor(id: number, tipo: number, tamanho: string, preco: number, estoque: number, categoria: number) {
        super(id, tipo, tamanho, preco, estoque);
        this._categoria = categoria;
    }

    public visualizar(): void {

        let categoria = "";

        switch (this._categoria) {
            case 1: categoria = "Camiseta"; break;
            case 2: categoria = "Calça"; break;
            case 3: categoria = "Vestido"; break;
            case 4: categoria = "Sapato"; break;
        }

        super.visualizar();
        console.log("Categoria da roupa: " + categoria);
    }

}