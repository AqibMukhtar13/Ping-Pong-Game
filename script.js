var ball = document.getElementById('ball');
var rod1 = document.getElementById('rod1');
var rod2 = document.getElementById('rod2');

const storeName = "PPName";
const storeScore = "PPMaxScore";
const rod1Name = "Rod 1";
const rod2Name = "Rod 2";

let score = 0,
    maxScore = 0,
    movement,
    rod,
    ballSpeedX = 2,
    ballSpeedY = 2;

let gameOn = false;

let windowWidth = window.innerWidth,
    windowHeight = window.innerHeight;


// Initialize game
(function () {
    rod = localStorage.getItem(storeName);
    maxScore = parseInt(localStorage.getItem(storeScore)) || 0;

    if (rod === null) {
        alert(
            "This is the first time you are playing this game.\n\n" +
            "CONTROLS:\n" +
            "A → Move Left\n" +
            "D → Move Right\n" +
            "Enter → Start Game\n\n" +
            "LET'S START!"
        );
        rod = rod1Name;
    } else {
        alert(
            rod + " has maximum score of " + (maxScore * 100) + "\n\n" +
            "CONTROLS:\n" +
            "A → Move Left\n" +
            "D → Move Right\n" +
            "Enter → Start Game\n"
        );
    }

    resetBoard(rod);
})();


// Reset board
function resetBoard(rodName) {
    rod1.style.left = (windowWidth - rod1.offsetWidth) / 2 + 'px';
    rod2.style.left = (windowWidth - rod2.offsetWidth) / 2 + 'px';
    ball.style.left = (windowWidth - ball.offsetWidth) / 2 + 'px';

    if (rodName === rod2Name) {
        ball.style.top = (rod1.offsetTop + rod1.offsetHeight + 2) + 'px';
        ballSpeedY = 2;
    } else {
        ball.style.top = (rod2.offsetTop - ball.offsetHeight - 2) + 'px';
        ballSpeedY = -2;
    }

    score = 0;
    gameOn = false;
}


// Store winner
function storeWin(winner, score) {
    if (score > maxScore) {
        maxScore = score;
        localStorage.setItem(storeName, winner);
        localStorage.setItem(storeScore, maxScore);
    }

    clearInterval(movement);
    resetBoard(winner);

    alert(
        winner + " wins with a score of " + (score * 100) +
        "\nMax score is: " + (maxScore * 100) + "\n\n" +
        "CONTROLS:\n" +
        "A → Move Left\n" +
        "D → Move Right\n" +
        "Enter → Start Game\n"
    );
}


// Controls
window.addEventListener('keydown', function (event) {
    let rodSpeed = 20;
    let rodRect = rod1.getBoundingClientRect();

    // Move Right
    if (event.code === "KeyD" && (rodRect.x + rodRect.width < windowWidth)) {
        let newLeft = rodRect.x + rodSpeed;
        rod1.style.left = newLeft + 'px';
        rod2.style.left = newLeft + 'px';
    }

    // Move Left
    else if (event.code === "KeyA" && rodRect.x > 0) {
        let newLeft = rodRect.x - rodSpeed;
        rod1.style.left = newLeft + 'px';
        rod2.style.left = newLeft + 'px';
    }

    // Start Game
    if (event.code === "Enter" && !gameOn) {
        gameOn = true;

        let ballRect = ball.getBoundingClientRect();
        let ballX = ballRect.x;
        let ballY = ballRect.y;
        let ballDia = ballRect.width;

        let rod1Height = rod1.offsetHeight;
        let rod2Height = rod2.offsetHeight;
        let rod1Width = rod1.offsetWidth;
        let rod2Width = rod2.offsetWidth;

        movement = setInterval(function () {

            ballX += ballSpeedX;
            ballY += ballSpeedY;

            let rod1X = rod1.getBoundingClientRect().x;
            let rod2X = rod2.getBoundingClientRect().x;

            ball.style.left = ballX + 'px';
            ball.style.top = ballY + 'px';

            // Wall collision
            if ((ballX + ballDia) > windowWidth || ballX < 0) {
                ballSpeedX = -ballSpeedX;
            }

            let ballCenter = ballX + ballDia / 2;

            // Rod 1 collision
            if (ballY <= rod1Height) {
                if (ballCenter >= rod1X && ballCenter <= (rod1X + rod1Width)) {
                    ballSpeedY = -ballSpeedY;
                    score++;
                } else {
                    storeWin(rod2Name, score);
                }
            }

            // Rod 2 collision
            else if ((ballY + ballDia) >= (windowHeight - rod2Height)) {
                if (ballCenter >= rod2X && ballCenter <= (rod2X + rod2Width)) {
                    ballSpeedY = -ballSpeedY;
                    score++;
                } else {
                    storeWin(rod1Name, score);
                }
            }

        }, 10);
    }
});


// Update window size on resize
window.addEventListener("resize", function () {
    windowWidth = window.innerWidth;
    windowHeight = window.innerHeight;
});