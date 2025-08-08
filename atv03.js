const numeroCorreto = 10;

while (true) {
    let palpite = prompt("Adivinhe o número entre 1 e 10:");

    palpite = Number(palpite);

    if (palpite === numeroCorreto) {
        alert("Parabéns!");
        break;
    } else {
        alert("Errado!");
    }
}