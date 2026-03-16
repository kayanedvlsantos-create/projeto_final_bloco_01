import { Produtos } from "../model/Produtos";

export interface ProdutosRepository {

    buscarId(id: number): void;

    listarTodos(): void;

    cadastrar(produto: Produtos): void;

    atualizar(produto: Produtos): void;

    deletar(id: number): void;

}