// Função auxiliar para mostrar os resultados na tela HTML
function exibirResultado(mensagem) {
    document.getElementById("telaResultado").innerHTML = mensagem;
}

// [1] Exibir o nome
function mostrarNome(nome) {
    alert("Olá, " + nome + "!");
    exibirResultado("Olá, " + nome + "!");
}

// [2] Calcular Área do Triângulo
function calcularAreaTriangulo(base, altura) {
    let area = (base * altura) / 2;
    exibirResultado("A área do triângulo é: " + area);
}

// [3] Calcular Idade em Dias
function calcularIdadeDias(anos) {
    let dias = anos * 365;
    exibirResultado("Você já viveu aproximadamente " + dias + " dias.");
}

// [4] Converter Idade em Meses e Dias
function converterIdade(anos) {
    let meses = anos * 12;
    let dias = anos * 365;
    exibirResultado("Sua idade equivale a " + meses + " meses ou " + dias + " dias.");
}

// [5] Calcular Média de Três Notas
function calcularMedia(nota1, nota2, nota3) {
    let media = (nota1 + nota2 + nota3) / 3;
    exibirResultado("A média final do aluno é: " + media.toFixed(2));
}

// [6] Calcular Desconto
function calcularDesconto(preco, desconto) {
    let valorDesconto = (preco * desconto) / 100;
    let precoFinal = preco - valorDesconto;
    exibirResultado("O preço final com " + desconto + "% de desconto é R$ " + precoFinal.toFixed(2));
}

// [7] Tabuada de 1 a 10
function tabuada(numero) {
    let resultadoHTML = "Tabuada do " + numero + ":<br>";
    for (let i = 1; i <= 10; i++) {
        resultadoHTML += numero + " x " + i + " = " + (numero * i) + "<br>";
    }
    exibirResultado(resultadoHTML);
}

// [8] Converter Metros para Centímetros
function converterMedida(metros) {
    let centimetros = metros * 100;
    exibirResultado(metros + " metro(s) equivale(m) a " + centimetros + " centímetros.");
}