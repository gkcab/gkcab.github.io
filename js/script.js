const cards = document.querySelectorAll(".memory-card");

const scoreDisplay = document.getElementById("score");
const timerDisplay = document.getElementById("timer");

const startBtn = document.getElementById("startBtn");
const resetBtn = document.getElementById("resetBtn");

const flipSound = document.getElementById("flipSound");

let score = 0;
let timer = 0;

let interval = null;

let firstCard = null;
let secondCard = null;

let lockBoard = false;

function shuffleCards() {

    cards.forEach(card => {

        let randomPos = Math.floor(Math.random() * cards.length);

        card.style.order = randomPos;

    });

}

function resetTurn() {

    firstCard = null;
    secondCard = null;

    lockBoard = false;

}

function checkMatch() {

    if (
        firstCard.dataset.image ===
        secondCard.dataset.image
    ) {

        score++;

        scoreDisplay.textContent = score;

        firstCard.removeEventListener("click", flipCard);
        secondCard.removeEventListener("click", flipCard);

        resetTurn();

        if (score === 3) {

            clearInterval(interval);

            localStorage.setItem(
                "lastTime",
                timer
            );

            localStorage.setItem(
                "lastScore",
                score
            );

            const bestTime =
                localStorage.getItem("bestTime");

            if (
                bestTime === null ||
                timer < Number(bestTime)
            ) {

                localStorage.setItem(
                    "bestTime",
                    timer
                );

            }

            alert(
                "You Win! Time: " +
                timer +
                " seconds"
            );

        }

    } else {

        lockBoard = true;

        setTimeout(() => {

            firstCard.innerHTML = "?";
            secondCard.innerHTML = "?";

            resetTurn();

        }, 1000);

    }

}

function flipCard() {

    if (lockBoard) return;

    if (this === firstCard) return;

    if (this.querySelector("img")) return;

    flipSound.currentTime = 0;
    flipSound.play();

    this.innerHTML =
        `<img src="${this.dataset.image}" alt="Card">`;

    if (!firstCard) {

        firstCard = this;

        return;

    }

    secondCard = this;

    checkMatch();

}

function resetGame() {

    clearInterval(interval);

    timer = 0;
    score = 0;

    timerDisplay.textContent = "0";
    scoreDisplay.textContent = "0";

    cards.forEach(card => {

        card.innerHTML = "?";

        card.removeEventListener(
            "click",
            flipCard
        );

        card.addEventListener(
            "click",
            flipCard
        );

    });

    shuffleCards();

    resetTurn();

}

startBtn.addEventListener("click", () => {

    resetGame();

    interval = setInterval(() => {

        timer++;

        timerDisplay.textContent = timer;

    }, 1000);

});

resetBtn.addEventListener("click", resetGame);

cards.forEach(card => {

    card.addEventListener(
        "click",
        flipCard
    );

});

shuffleCards();