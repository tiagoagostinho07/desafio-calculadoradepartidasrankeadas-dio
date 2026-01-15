let saldoVitorias = calcularSaldo(80, 8)
let nivel = descobrirNivel(saldoVitorias)

function calcularSaldo(vitorias, derrotas) {
    return vitorias - derrotas;
}

function descobrirNivel(saldo) {
    if (saldo < 10){
        return "Ferro"
    } else if (saldo > 10 && saldo <= 20){
        return "Bronze"
    } else if (saldo > 20 && saldo <= 50){
        return "Prata"
    } else if (saldo > 50 && saldo <= 80){
        return "Ouro"
    } else if (saldo > 80 && saldo <= 90){
        return "Diamante"
    } else if (saldo > 90 && saldo <= 100){
        return "Lendário"
    } else if (saldo >= 101){
        return "Imortal"
    }
}

console.log(`O Herói tem de saldo de ${saldoVitorias} está no nível de ${nivel}`)