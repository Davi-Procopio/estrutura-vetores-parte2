let numeros = [
    parseFloat(prompt('Digite o primeiro número:')),
    parseFloat(prompt('Digite o segundo número:')),
    parseFloat(prompt('Digite o terceiro número')),
    parseFloat(prompt('Digite o quarto número:')),
    parseFloat(prompt('Digite o quinto número:')),
    parseFloat(prompt('Digite o sexto número:')),
    parseFloat(prompt('Digite o sétimo e último número:'))
]

let listaFinal = ""
let soma = 0

for (let i = 6; i >= 0; i--) {
    listaFinal += numeros[i] + ", "
    soma += numeros[i]
}

let media = (soma / 7).toFixed(2) 

let acima = ""

for (let i = 0; i < 7; i++) {
    if (numeros[i] > media) {
        acima += numeros[i] + ", "
    }
}

alert("Lista inversa: " + listaFinal + "\nMédia: " + media + "\nAcima da média: " + acima)