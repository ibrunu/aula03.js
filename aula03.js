let numero;

do {
    numero = parseFloat(prompt("Digite um número (negativo para sair):"));

    console.log("Você digitou:", numero);
    
} while (numero >= 0); 
console.log("Número negativo inserido. Encerrando o programa.");


