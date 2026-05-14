const scoreEl0 = document.querySelector("#score--0");
const scoreEl1 = document.querySelector("#score--1");
const diceEl = document.querySelector(".dice");
const btnNew = document.querySelector(".btn--new");
const rollbtn = document.querySelector(".btn--roll");
const holdbtn = document.querySelector(".btn--hold");
const playerEl0 = document.querySelector(".player--0");
const playerEl1 = document.querySelector(".player--1");

let currentScore = 0;
let activePlayer = 0;
let scores = [0, 0];
let gamePlaying = true;
scoreEl0.textContent = 0;
scoreEl1.textContent = 0;
diceEl.classList.add("hidden");
document.querySelector(".btn--roll").addEventListener("click", function () {
  if (gamePlaying) {
    let dice = Math.trunc(Math.random() * 6) + 1;
    diceEl.classList.remove("hidden");
    diceEl.src = `dice-${dice}.png`;
    if (dice !== 1) {
      currentScore += dice;
      document.querySelector(`#current--${activePlayer}`).textContent =
        currentScore;
    } else {
      if (activePlayer === 0) {
        document.querySelector(`#current--${activePlayer}`).textContent = 0;
        currentScore = 0;
        activePlayer = 1;
        playerEl0.classList.remove("player--active");
        playerEl1.classList.add("player--active");
      } else {
        document.querySelector(`#current--${activePlayer}`).textContent = 0;
        currentScore = 0;
        activePlayer = 0;
        playerEl1.classList.remove("player--active");
        playerEl0.classList.add("player--active");
      }
    }
  }
});

holdbtn.addEventListener("click", function () {
  if (gamePlaying) {
    scores[activePlayer] = scores[activePlayer] + currentScore;
    document.getElementById(`score--${activePlayer}`).textContent =
      scores[activePlayer];
  }

  if (scores[activePlayer] >= 20) {
    gamePlaying = false;
    document
      .querySelector(`.player--${activePlayer}`)
      .classList.add("player--winner");
    document
      .querySelector(`player--${activePlayer}`)
      .classList.remove("player--active");
  }
  if (activePlayer === 0) {
    document.querySelector(`#current--${activePlayer}`).textContent = 0;
    currentScore = 0;
    activePlayer = 1;
    playerEl0.classList.remove("player--active");
    playerEl1.classList.add("player--active");
  } else {
    document.querySelector(`#current--${activePlayer}`).textContent = 0;
    currentScore = 0;
    activePlayer = 0;
    playerEl1.classList.remove("player--active");
    playerEl0.classList.add("player--active");
  }
});
btnNew.addEventListener("click", function () {
  gamePlaying = true;
  currentScore = 0;
  activePlayer = 0;
  scores = [0, 0];
  diceEl.classList.add("hidden");
  document.querySelector("#current--0").textContent = 0;
  document.querySelector("#current--1").textContent = 0;
  document.querySelector("#score--0").textContent = 0;
  document.querySelector("#score--1").textContent = 0;
  playerEl0.classList.add("player--active");
  playerEl1.classList.remove("player--active");
  document.querySelector(".player--0").classList.remove("player--winner");
  document.querySelector(".player--1").classList.remove("player--winner");
});
