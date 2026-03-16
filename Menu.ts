import readlinesync = require("readline-sync");
import { colors } from './src/util/Colors';


export function main() {


    let opcao: number;


    while (true) {


      console.log(colors.fg.magentastrong, "***************************************************************");
        console.log(colors.fg.blackstrong, "                                                               ");
        console.log("                      Rato Manchado Loja                       ");
        console.log("                                                               ");
        console.log(colors.fg.magentastrong, "***************************************************************");
        console.log(
            "                                                               ");
        console.log(colors.fg.blackstrong, "                       1 - Produtos                               ");
        console.log("                        2 - Contato                                ");
        console.log("                        3 - FAQ                                    ");
        console.log("                        4 - Sobre                                  ");
        console.log("                        5 - Sair                                   ");
        console.log("                                                               ");
        console.log(colors.fg.magentastrong, "***************************************************************");
        console.log("                                                               ",
            colors.reset);
     console.log("Entre com a opção desejada:");
        opcao = readlinesync.questionInt("");
   
        if (opcao == 5){
            console.log(colors.fg.blackstrong,
                "\nVolte sempre!!");
            sobre();
            console.log(colors.reset);
            process.exit(0);
        }
       
        switch (opcao) {
            case 1:
                let opcaoProduto: number;
                console.log(colors.fg.blackstrong,
                    "\nProdutos:\n");
                console.log("1 - Roupas (moda sustentável) \n2 - Bijuterias artesanais \n3 - Nail sets \n", colors.reset);
                    opcaoProduto = readlinesync.questionInt()

                    switch(opcaoProduto) {
                        case 1:
                            console.log("\nCamiseta estampa Frutiger Metro - R$25,00 \nCalça jeans cintura baixa - R$30,00 \nCasaco inspo. Vivienne Westwood - R$50,00")

                            break;
                        case 2:
                            console.log("\nColares - R$45,00 \nPulseiras - R$20.00 \nBrincos - R$15,00")

                            break;
                        case 3:
                            console.log("\nNail set simples - R$50,00 \nNail set decoração 3d - R$70,00\n")

                            break;

                    }


                    keyPress()
                break;
            case 2:
                console.log(colors.fg.blackstrong,
                    "\nContato\n\n", colors.reset);


                    keyPress()
                break;
            case 3:
                console.log(colors.fg.blackstrong,
                    "\n\nFAQ\n\n", colors.reset);


                    keyPress()
                break;
            case 4:
                console.log(colors.fg.blackstrong,
                    "\n\nSobre:\n\n", colors.reset);
                console.log("A Loja Rato Manchado nasceu em 2026 com o objetivo de juntar todos os meus produtos em um único lugar. \nCom carinho, por @ratomanchado.")


                    keyPress()
                break;
            default:
                console.log(colors.fg.redstrong,
                    "\nOpção Inválida!", colors.reset);


                keyPress()
                break;
        }
    }
}
   
    export function sobre(): void {
    console.log("\n******************************************************************");
    console.log("Projeto desenvolvido por: Kayane (Kay Ira) do Val Lima dos Santos ");
    console.log("Aluno da Generation Brasil - kayanedvlsantos@gmail.com");
    console.log("https://github.com/kayanedvlsantos-create");
    console.log("*******************************************************************");




}


function keyPress(): void {
    console.log(colors.reset, "");
    console.log("\nPressione a tecla Enter para continuar.");
    readlinesync.prompt();
}
main();
