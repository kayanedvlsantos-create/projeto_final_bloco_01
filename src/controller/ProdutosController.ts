import { Produtos } from "../model/Produtos";
import { ProdutosRepository } from "../repository/ProdutosRepository";

export class ProdutosController implements ProdutosRepository {

    private listaProdutos: Array<Produtos> = new Array<Produtos>();

    buscarId(id: number): void {

        let produto = this.buscarNoArray(id);

        if (produto != null)
            produto.visualizar();
        else
            console.log("\nProduto não encontrado!");

    }

    listarTodos(): void {

        for (let produto of this.listaProdutos) {
            produto.visualizar();
        }

    }

    cadastrar(produto: Produtos): void {

        this.listaProdutos.push(produto);
        console.log("\nProduto cadastrado com sucesso!");

    }

    atualizar(produto: Produtos): void {

        let buscaProduto = this.buscarNoArray(produto.id);

        if (buscaProduto != null) {

            this.listaProdutos[this.listaProdutos.indexOf(buscaProduto)] = produto;
            console.log("\nProduto atualizado!");

        } else {

            console.log("\nProduto não encontrado!");

        }

    }

    deletar(id: number): void {

        let buscaProduto = this.buscarNoArray(id);

        if (buscaProduto != null) {

            this.listaProdutos.splice(this.listaProdutos.indexOf(buscaProduto), 1);
            console.log("\nProduto removido!");

        } else {

            console.log("\nProduto não encontrado!");

        }

    }

    public buscarNoArray(id: number): Produtos | null {

        for (let produto of this.listaProdutos) {

            if (produto.id === id)
                return produto;

        }

        return null;

    }

}