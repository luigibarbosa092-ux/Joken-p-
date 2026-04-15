const result = document.querySelector('.result')
const humanscore = document.querySelector('#human-score')
const machinescore = document.querySelector('#machine-score')

let humanScoreNumber= 0
let machineScoreNumber = 0

const playhuman = (humanchoice) => {
playtheGame(humanchoice, playmachine())
}

const playmachine = () => {
    const choices = ['rock', 'paper', 'scissors']
    const randomNumber = Math.floor(Math.random() * choices.length)

    return choices[randomNumber]

}

const playtheGame = (human, machine) => {
    console.log('humano:' + human + ' maquina:' + machine)
    if (human === machine) {
        result.innerHTML = 'Deu empate!'
    } else if ((human === 'rock' && machine === 'scissors') ||
               (human === 'paper' && machine === 'rock') ||
               (human === 'scissors' && machine === 'paper')) {
        result.innerHTML = 'Você ganhou!'
        humanScoreNumber++
        humanscore.innerHTML = humanScoreNumber
    } else {
        result.innerHTML = 'Você perdeu!'
        machineScoreNumber++
        machinescore.innerHTML = machineScoreNumber
    }
}



 




