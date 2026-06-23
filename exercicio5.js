const readline = require("readline");

const rl = readline.createInterface({
    input: process.stdin,
    output: process.stdout
});

rl.question("Digite sua idade: ", function(idade) {

    let resultado = idade >= 16
        ? "Pode votar"
        : "Não pode votar";

    console.log(resultado);

    rl.close();
});