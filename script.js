function gerarTabuada() {
    let x = document.getElementById("numero").value;
    let saida = document.getElementById("saida");

    if (x === "") {
        saida.innerHTML = "Por favor, digite um número!";
        return;
    }

    let texto = "";
    for (let i = 1; i <= 10; i++) {
        texto += x + " * " + i + " = " + (x * i) + "<br>";
    }

    saida.innerHTML = texto;
}