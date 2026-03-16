import readlinesync = require("readline-sync");
import { colors } from './src/util/Colors';
import { Produtos } from "./src/model/Produtos";
import { Roupas } from "./src/model/Roupas";
import { Bijouterias } from "./src/model/Bijouterias";
import { NailSets } from "./src/model/NailSets";

export function main() {

let opcao: number;

// LISTA DE PRODUTOS
let produtos: Array<Produtos> = new Array<Produtos>();

// ROUPAS
produtos.push(new Roupas(111,1,"P",25,10,1));
produtos.push(new Roupas(112,1,"M",35,5,2));
produtos.push(new Roupas(113,1,"G",30,3,3));
produtos.push(new Roupas(114,1,"GG",20,4,4));

// BIJOUTERIAS
produtos.push(new Bijouterias(221,2,"U",30,6,1));
produtos.push(new Bijouterias(222,2,"U",25,8,2));
produtos.push(new Bijouterias(223,2,"U",10,10,3));

// NAIL SETS
produtos.push(new NailSets(331,3,"U",50,4,1));
produtos.push(new NailSets(332,3,"U",70,2,2));

while(true){

console.log(colors.fg.magentastrong,"***************************************************************");
console.log("                      Rato Manchado Loja");
console.log("***************************************************************");
console.log("1 - Produtos");
console.log("2 - Contato");
console.log("3 - FAQ");
console.log("4 - Sobre");
console.log("5 - Sair");
console.log("***************************************************************");
console.log(colors.reset);

opcao = readlinesync.questionInt("Escolha uma opcao: ");

if(opcao == 5){
console.log("\nVolte sempre!");
sobre();
process.exit(0);
}

switch(opcao){

case 1:

let categoria: number;

console.log("\nCategorias de Produtos");
console.log("1 - Roupas");
console.log("2 - Bijouterias");
console.log("3 - Nail Sets");

categoria = readlinesync.questionInt("\nEscolha uma categoria: ");

console.log("\nPRODUTOS DISPONÍVEIS\n");

for(let produto of produtos){

if(produto.tipo === categoria){
produto.visualizar();
}

}

let idProduto = readlinesync.questionInt("\nDigite o ID do produto para visualizar ou 0 para voltar: ");

if(idProduto != 0){

let produtoSelecionado = produtos.find(p => p.id === idProduto);

if(produtoSelecionado != null){

console.log("\nDETALHES DO PRODUTO\n");

produtoSelecionado.visualizar();

console.log("\n1 - Comprar");
console.log("2 - Voltar");

let opcaoCompra = readlinesync.questionInt("\nEscolha uma opção: ");

if(opcaoCompra == 1){

let quantidade = readlinesync.questionInt("\nQuantidade: ");

if(produtoSelecionado.comprar(quantidade)){
console.log("\nCompra realizada com sucesso!");
}

}

}else{

console.log("\nProduto não encontrado!");

}

}

keyPress();
break;

case 2:

console.log("\nContato\n");
console.log("E-mail: irasbrecho@gmail.com");
console.log("Instagram: @ratomanchado");

keyPress();
break;

case 3:

console.log("\nFAQ\n");
console.log("Perguntas frequentes em breve.");

keyPress();
break;

case 4:

console.log("\nSobre\n");
console.log("A Loja Rato Manchado nasceu em 2026 com o objetivo de juntar todos os meus produtos em um único lugar.");
console.log("Com carinho, por @ratomanchado.");

keyPress();
break;

default:
console.log("\nOpção inválida!");
keyPress();

}

}
}

export function sobre(): void {

console.log("\n******************************************************************");
console.log("Projeto desenvolvido por: Kayane (Kay Ira) do Val Lima dos Santos");
console.log("Aluno da Generation Brasil");
console.log("https://github.com/kayanedvlsantos-create");
console.log("*******************************************************************");

}

function keyPress(): void {

console.log("\nPressione ENTER para continuar...");
readlinesync.prompt();

}

main();