export abstract class Produtos {

    private _id: number;
    private _tipo: number;
    private _tamanho: string;
    private _preco: number;
    private _estoque: number;

    constructor(id: number, tipo: number, tamanho: string, preco: number, estoque: number) {
        this._id = id;
        this._tipo = tipo;
        this._tamanho = tamanho;
        this._preco = preco;
        this._estoque = estoque;
    }

    public get id() {
        return this._id;
    }

    public set id(id: number) {
        this._id = id;
    }

    public get tipo() {
        return this._tipo;
    }

    public set tipo(tipo: number) {
        this._tipo = tipo;
    }

    public get tamanho() {
        return this._tamanho;
    }

    public set tamanho(tamanho: string) {
        this._tamanho = tamanho;
    }

    public get preco() {
        return this._preco;
    }

    public set preco(preco: number) {
        this._preco = preco;
    }

    public get estoque() {
        return this._estoque;
    }

    public set estoque(estoque: number) {
        this._estoque = estoque;
    }

    public comprar(quantidade: number): boolean {

        if (quantidade <= 0) {
            console.log("\nQuantidade inválida!");
            return false;
        }

        if (this._estoque < quantidade) {
            console.log("\nQuantidade maior do que disponível no estoque!");
            return false;
        }

        this._estoque -= quantidade;

        return true;
    }

    public visualizar(): void {

        let tipo: string = "";

        switch (this._tipo) {
            case 1:
                tipo = "Roupa";
                break;
            case 2:
                tipo = "Bijouteria";
                break;
            case 3:
                tipo = "Nail Set";
                break;
        }

        console.log("\n*****************************************************");
        console.log("Produto:");
        console.log("Id do produto: " + this._id);
        console.log("Tipo: " + tipo);
        console.log("Tamanho: " + this._tamanho);
        console.log("Preco: R$" + this._preco.toFixed(2));
        console.log("Quantidade no estoque: " + this._estoque);
    }
}