const canvas = document.getElementById("gameCanvas");
const ctx = canvas.getContext("2d");

canvas.width = 400;
canvas.height = 600;

let car = { x: 180, y: 500, width: 40, height: 80 };
let obstacles = [];
let speed = 3;
let score = 0;
let gameRunning = true;

// Load images
const carImg = new Image();
carImg.src = "car.png"; // Make sure the car.png image is in the same folder

const obstacleImg = new Image();
obstacleImg.src = "obstacle.png"; // Make sure the obstacle.png image is in the same folder

// Handle key presses for car movement
document.addEventListener("keydown", function (e) {
    if (e.key === "ArrowLeft" && car.x > 10) car.x -= 20;
    if (e.key === "ArrowRight" && car.x < 350) car.x += 20;
});

// Update game objects
function update() {
    if (!gameRunning) return;

    // Move obstacles
    obstacles.forEach((obs, index) => {
        obs.y += speed;
        if (obs.y > canvas.height) {
            obstacles.splice(index, 1); // Remove obstacle
            score += 10; // Increase score
            speed += 0.2; // Increase speed over time
        }

        // Collision detection with the car
        if (
            car.x < obs.x + obs.width &&
            car.x + car.width > obs.x &&
            car.y < obs.y + obs.height &&
            car.y + car.height > obs.y
        ) {
            gameRunning = false;
            alert("Game Over! Your score: " + score);
            saveScore(score); // Save the score to the database
        }
    });

    // Generate new obstacles
    if (Math.random() < 0.02) {
        obstacles.push({
            x: Math.random() * (canvas.width - 40),
            y: -80, // Start off-screen
            width: 40,
            height: 80,
        });
    }
}

// Draw everything on the canvas
function draw() {
    ctx.clearRect(0, 0, canvas.width, canvas.height); // Clear canvas

    // Draw car
    ctx.drawImage(carImg, car.x, car.y, car.width, car.height);

    // Draw obstacles
    obstacles.forEach((obs) => {
        ctx.drawImage(obstacleImg, obs.x, obs.y, obs.width, obs.height);
    });

    // Update score on screen
    document.getElementById("score").innerText = score;
}

// Game loop
function gameLoop() {
    update();
    draw();
    if (gameRunning) requestAnimationFrame(gameLoop);
}

gameLoop();

// Save score using PHP
function saveScore(score) {
    fetch("game.php", {
        method: "POST",
        headers: { "Content-Type": "application/x-www-form-urlencoded" },
        body: "score=" + score,
    });
}
