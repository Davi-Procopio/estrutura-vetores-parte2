let vetor1 = []
let vetor2 = []
let resultado = []
let cont = 0

for (let i = 0; i < 5; i++) {
    vetor1[i] = parseInt(prompt("Vetor 1 - número " + (i + 1)))
}

for (let i = 0; i < 5; i++) {
    vetor2[i] = parseInt(prompt("Vetor 2 - número " + (i + 1)))
}

for (let i = 0; i < 5; i++) {
    for (let j = 0; j < 5; j++) {

        if (vetor1[i] == vetor2[j]) {

            let repetido = false

            for (let k = 0; k < cont; k++) {
                if (resultado[k] == vetor1[i]) {
                    repetido = true
                }
            }

            if (repetido == false) {
                resultado[cont] = vetor1[i]
                cont++
            }
        }
    }
}

alert(resultado)