const readline = require("readline");

const rl = readline.createInterface({
    input: process.stdin,
    output: process.stdout
});

rl.question("Está matriculado? (sim/nao): ", function(matriculado) {

    rl.question("Digite a idade do aluno: ", function(idade) {

        let resultado;

        if (matriculado.toLowerCase() !== "sim") {
            resultado = "Aluno não matriculado";
        } 
        else if (idade < 6) {
            resultado = "Educação Infantil";
        } 
        else if (idade <= 10) {
            resultado = "Ensino Fundamental I";
        } 
        else if (idade <= 14) {
            resultado = "Ensino Fundamental II";
        } 
        else if (idade <= 17) {
            resultado = "Ensino Médio";
        } 
        else {
            resultado = "Ensino Superior ou EJA";
        }

        console.log(resultado);

        rl.close();
    });
});