let firstCard;
let secondCard;
let cards = [];
let sum;

let cardsEl = document.getElementById("cards-el");
let sumEl = document.getElementById("sum-el");

let player = {
    name: "lissa",
    chips: 313
};

let playerEl = document.getElementById("player-el");
playerEl.textContent = player.name + ": $" + player.chips;

let started = false;
let hasBlackJack = false;
let isAlive = true;
let message = "";

console.log("First Card: " + firstCard);
console.log("Second Card: " + secondCard);
console.log("Sum: " + sum);

// get a random number between 2 and 11 for blackjack cards
function getRandomNumber(){
    let randomNumber = Math.floor(Math.random()*10) + 2;
    return randomNumber;
}

function startGame() {
    // initialize the game only if it hasn't started yet
    if (started === false) {
        started = true;
        firstCard = getRandomNumber();
        secondCard = getRandomNumber();
        sum = firstCard + secondCard;
        updateSum();
        for (let i = 0; i < 2; i++) {
            card = i === 0 ? firstCard : secondCard;
            updateCards(card);
        }
    }   

    gamePlay();
}

function gamePlay() {  // check the game status and update the message accordingly
    if (sum < 21) {
        message = "Do you want to draw a new card?";
    } else if (sum === 21) {
        message = "Wohoo! You've got Blackjack!";
        hasBlackJack = true;
    } else {
        message = "You're out of the game!";
        isAlive = false;
    }

    document.getElementById("message-el").textContent = message;
}

function updateCards(card) {
    cards.push(card);
    cardsEl.textContent = "Cards: " + cards.join(" ");
}

function updateSum() {
    sumEl.textContent = "Sum: " + sum;
}

function newCard() {
    if (isAlive === true && hasBlackJack === false && started === true) {
        let card = getRandomNumber();
        sum += card;
        updateSum();
        updateCards(card);
        gamePlay();
    }
}

function resetGame() {
    firstCard = 0;
    secondCard = 0;
    sum = 0;
    started = false;
    hasBlackJack = false;
    isAlive = true;
    message = "";
    cards = [];
    document.getElementById("message-el").textContent = "Game reset. Click 'Start Game' to play again.";
    document.getElementById("cards-el").textContent = "Cards:";
    document.getElementById("sum-el").textContent = "Sum:";
}
