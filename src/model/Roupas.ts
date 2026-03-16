import { Produtos } from "./Produtos";

export class Roupas extends Produtos {

    private _categoria: number;

    constructor(id: number, tipo: number, tamanho: string, preco: number, estoque: number, categoria: number) {
        super(id, tipo, tamanho, preco, estoque);
        this._categoria = categoria;
    }

    public get categoria() {
        return this._categoria;
    }

    public set categoria(categoria: number) {
        this._categoria = categoria;
    }

    public visualizar(): void {

        let categoria: string = "";

        switch (this._categoria) {
            case 1:
                categoria = "Camiseta";
                break;
            case 2:
                categoria = "Calça";
                break;
            case 3:
                categoria = "Vestido";
                break;
            case 4:
                categoria = "Sapato";
                break;
            default:
                categoria = "Categoria não definida";
        }

        super.visualizar();
        console.log("Categoria da roupa: " + categoria);
    }
}