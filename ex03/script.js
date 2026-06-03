let nomes = []
let idades = []

for (let i = 0; i < 9; i++) {
    nomes[i] = prompt("Digite o nome da pessoa:")
    idades[i] = parseInt(prompt("Digite a idade da pessoa:"))
}

for (let i = 0; i < 9; i++) {
    if (idades[i] < 18) {
        alert(nomes[i] + " - " + idades[i])
    }
}