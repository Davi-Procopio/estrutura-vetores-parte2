let nomes = [
    prompt('Digite o primeiro nome:'),
    prompt('Digite o segundo nome:'),
    prompt('Digite o terceiro nome:'),
    prompt('Digite o quarto nome:'),
    prompt('Digite o quinto nome:'),
    prompt('Digite o sexto nome:'),
    prompt('Digite o sétimo e último nome:')
]
let listaFinal = ""

for (let i = 6; i >= 0; i--) {
    listaFinal += nomes[i] + ", "
}

alert(listaFinal)