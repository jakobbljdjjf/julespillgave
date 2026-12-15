
let score = 0;
let missed = 0;

let position = 270;
let speed = 2;

let scoreText = document.getElementById("score");
let missedText = document.getElementById("missed");
let gameOverText = document.getElementById("gameOver");
let basket = document.getElementById("basket");
let game = document.getElementById("game");

let gifts = [];
let snowflakes = [];

let gameRunning = true;

// Lager gaver
function createGift() {

    let gift = document.createElement("div");

    gift.innerHTML = "🎁";
    gift.className = "gift";

    gift.style.left = Math.random() * 550 + "px";
    gift.style.top = "0px";

    game.appendChild(gift);

    gifts.push({
        element: gift,
        x: parseInt(gift.style.left),
        y: 0
    });
}

// Lager snø
function createSnow() {

    let snow = document.createElement("div");

    snow.innerHTML = "❄";
    snow.className = "snow";

    snow.style.left = Math.random() * 590 + "px";
    snow.style.fontSize = Math.random() * 15 + 10 + "px";

    game.appendChild(snow);

    snowflakes.push({
        element: snow,
        y: -10,
        speed: Math.random() * 2 + 1
    });
}

// Lager flere gaver
createGift();

setInterval(function() {

    if (gameRunning == true && gifts.length < 3) {
        createGift();
    }

}, 3500);

// Lager snø
for (let i = 0; i < 30; i++) {
    createSnow();
}

// Bevegelse med tastaturet
document.addEventListener("keydown", function(event) {

    if (gameRunning == false) {
        return;
    }

    if (event.key == "ArrowLeft") {
        position = position - 20;
    }

    if (event.key == "ArrowRight") {
        position = position + 20;
    }

    if (position < 0) {
        position = 0;
    }

    if (position > 530) {
        position = 530;
    }

    basket.style.left = position + "px";

});

// Hovedspillet
setInterval(function() {

    if (gameRunning == false) {
        return;
    }

    // Beveg gavene
    for (let i = 0; i < gifts.length; i++) {

        let gift = gifts[i];

        gift.y = gift.y + speed;
        gift.element.style.top = gift.y + "px";

        // Sjekk om kurven fanger gaven
        if (gift.y > 340 &&
            gift.x > position - 30 &&
            gift.x < position + 50) {

            score++;
            scoreText.innerHTML = score;

            gift.y = -30;
            gift.x = Math.random() * 550;

            gift.element.style.left = gift.x + "px";

            // Gjør spillet raskere
            speed = 2 + score * 0.05;
        }

        // Sjekk om vi mister gaven
        else if (gift.y > 400) {

            missed++;
            missedText.innerHTML = missed;

            gift.y = -30;
            gift.x = Math.random() * 550;

            gift.element.style.left = gift.x + "px";

            if (missed >= 5) {
                gameRunning = false;
                gameOverText.innerHTML = "GAME OVER! 🎅";
            }
        }
    }

    // Beveg snøen
    for (let i = 0; i < snowflakes.length; i++) {

        let snow = snowflakes[i];

        snow.y = snow.y + snow.speed;
        snow.element.style.top = snow.y + "px";

        if (snow.y > 400) {
            snow.y = -10;
            snow.element.style.left = Math.random() * 590 + "px";
        }
    }

}, 20);

// Restart-knapp
document.getElementById("restart").addEventListener("click", function() {

    score = 0;
    missed = 0;
    speed = 2;
    position = 270;

    scoreText.innerHTML = score;
    missedText.innerHTML = missed;

    gameOverText.innerHTML = "";

    basket.style.left = position + "px";

    for (let i = 0; i < gifts.length; i++) {
        gifts[i].y = -30;
        gifts[i].x = Math.random() * 550;
        gifts[i].element.style.top = "-30px";
        gifts[i].element.style.left = gifts[i].x + "px";
    }

    gameRunning = true;

});
