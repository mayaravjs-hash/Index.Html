let nome = "Mayara";
let idade = 18;
let almoçou = true;

console.log("nome:", nome);
console.log("idade:", idade);
console.log("almoçou:", almoçou);   

// exercicio 2
// crie duas variaveis numéricas (ex num1 e num2) e atribua valores a elas
let num1 = 20;
let num2 = 30;

// calcule a soma dos dois números
// console.log o resultado
let soma = num1 + num2;
console.log("soma:", soma);

// calcule a subtração dos dois números
// console.log o resultado
let subtracao = num1 - num2;
console.log("subtração:", subtracao);

//  calcule a multiplicação dos dois números
// console.log o resultado
let multiplicacao = num1 * num2;
console.log("multiplicação:", multiplicacao);   

// calcule a divisão dos dois números
// console.log o resultado
let divisao = num1 / num2;
console.log("divisão:", divisao);

// exercicio 3
// crie uma variavel com o nome de uma cidade (ex: São Paulo);
let cidade = "São Paulo";
// crie uma variavel com o nome de um estado (ex: SP);
let estado = "SP";  
// junte as duas variaveis usando template string
let localizacaoTemplate = `${cidade} - ${estado}`;  
console.log("localização (template string):", localizacaoTemplate);
// junte as duas variaveis usando concatenação (+)
let localizacao = cidade + " - " + estado;  
console.log("localização:", localizacao);
// exiba o resultado no console

// exercicio 4
// crie um prompt para perguntar a idade do usuário
let idadeUsuario = prompt("Qual a sua idade?");
// se a idade for maior ou igual a 18, exiba no console "Você pode tirar a carteira de motorista"
if (idadeUsuario >= 18) {
    console.log("Você pode tirar a carteira de motorista");
}
// se for menor, use o else para exibir um alert informando quanto anos faltam para que ele possa tirar a carteira
else {
    let anosFaltando = 18 - idadeUsuario;
    alert("Faltam " + anosFaltando + " anos para você poder tirar a carteira de motorista");
}   
// exercicio 5
// digite um numero no prompt e exiba a tabuada desse numero no console (de 1 a 10)
let numeroTabuada = prompt("Digite um número para ver a tabuada:"); 
console.log("Tabuada de " + numeroTabuada + ":");
for (let i = 1; i <= 10; i++) {
    let resultadoTabuada = numeroTabuada * i;
    console.log(numeroTabuada + " x " + i + " = " + resultadoTabuada);
}
// exercicio 6
// crie uma variavel numerica com o valor 25. crie uma segunda variavel do tipo string com o mesmo valor de "25"
let valorNumerico = 25;
let valorString = "25"; 
// Use o operador de igualdade (==) para comparar as duas variaveis e exiba o resultado no console
let comparacaoIgualdade = (valorNumerico == valorString);
console.log("Comparação com == :", comparacaoIgualdade);    
// Use o operador de identidade (===) para comparar as duas variaveis e exiba o resultado no console
let comparacaoIdentidade = (valorNumerico === valorString);
console.log("Comparação com === :", comparacaoIdentidade);
// Explique em um comentário porque os resultados são diferentes
// A comparação com == retorna true porque o valor é o mesmo, mas a comparação com === retorna false porque os tipos são diferentes (number vs string)
console.log("A comparação com == retorna true porque o valor é o mesmo, mas a comparação com === retorna false porque os tipos são diferentes (number vs string)");

// exercicio 9
// Use um laço for que vá de 1 a 20 
for (let i = 1; i <= 20; i++) {
    // Dentro do laço, verifique se o numero atual é impar, se for, use a instrução continue para pular para a próxima iteração
    if (i % 2 !== 0) {
        // continue;   Se for impar, pula para a próxima iteração
        continue;
    }
    console.log(i + " é par");
    // Se o numero for par, exiba no console a mensagem "encontrei um numero par: X" (sendo X o numero atual)
    console.log("encontrei um numero par: " + i);

}
// Digite dois numeros e uma operação (+, -, *, /) em prompts
let numero1 = parseFloat(prompt("Digite o primeiro número:"));
let numero2 = parseFloat(prompt("Digite o segundo número:"));
let operacao = prompt("Digite a operação (+, -, *, /):");   
if (isNaN(numero1) || isNaN(numero2)) {
    console.log("Operação escolhida foi: " + operacao + ". Um dos valores digitados não é um número válido.");
} else {
    let resultado;
    switch (operacao) {
        case "+":
            resultado = numero1 + numero2;  
            break;
        case "-":
            resultado = numero1 - numero2;  
            break;
        case "*":
            resultado = numero1 * numero2;
            break;
        case "/":
            if (numero2 !== 0) {
                resultado = numero1 / numero2;
            } else {
                console.log("Erro: Divisão por zero não é permitida.");
            }   
            break;
        default:
            console.log("Operação inválida. Por favor, escolha entre +, -, * ou /.");
            break;
    }
    if (resultado !== undefined) {
        console.log("Operação escolhida foi: " + operacao + ". O resultado é: " + resultado);
        
    }  
}       
