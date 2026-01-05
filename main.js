const userNameInput = document.getElementById('player-name').value;
const startButton = document.getElementById('start-button');

function startGame() {

}


function score(score) {
    let originalScore = score;
    return {
        increment() {
            return ++score;
        },
        decrement() {
            --score;
        },
        reset() {
            score = originalScore;
            return score;
        }
    }
}

function game() {
    let chance = [0, 1, 2]; 
    const randomIndex = Math.floor(Math.random() * chance.length);
    let wonRound = false;
    let gameEnd = false;
    
}

