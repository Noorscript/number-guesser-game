let humanScore = 0;
let computerScore = 0;
let currentRoundNumber = 1;

// Write your code below:

const generateTarget = () => {
    return Math.floor(Math.random() * 10);
};

const getAbsoluteDistance = (target, userGuess) => {
    return Math.abs(target - userGuess);
};

const compareGuesses = (humanGuess, computerGuess, target) => {
    if(humanGuess <0 || humanGuess > 10){
        alert('Please enter a valid guess between 0 and 10.');
        return false;
    }
    const humanDiff = getAbsoluteDistance(target, humanGuess);
    const computerDiff = getAbsoluteDistance(target, computerGuess);
    return humanDiff <= computerDiff;
};

const updateScore = (winner) => {
    if (winner === 'human'){
        humanScore++;
    }
    else{
        computerScore++;
    }
};

const advanceRound = () =>{
    currentRoundNumber++;
};