 const dino = document.getElementById("dino");
const obstacle = document.getElementById("obstacle");
const scoreText = document.getElementById("score");
const gameOver = document.getElementById("gameOver");

let score = 0;
let gameRunning = true;
let scored = false;

document.addEventListener("keydown", function(e){

    if(e.code==="Space"){
        jump();
    }

    if(e.key==="r" || e.key==="R"){
        location.reload();
    }

});

function jump(){

    if(!dino.classList.contains("jump")){

        dino.classList.add("jump");

        setTimeout(function(){

            dino.classList.remove("jump");

        },600);

    }

}

setInterval(function(){

    if(!gameRunning) return;

    let dinoBottom = parseInt(window.getComputedStyle(dino).getPropertyValue("bottom"));

    let obstacleLeft = parseInt(window.getComputedStyle(obstacle).getPropertyValue("left"));

    // Collision
    if(obstacleLeft>60 && obstacleLeft<130 && dinoBottom<60){

        gameRunning=false;

        obstacle.style.animation="none";

        gameOver.style.display="block";

    }

    // Score
    if(obstacleLeft<50 && !scored){

        score++;

        scoreText.innerHTML="Score : "+score;

        scored=true;

    }

    if(obstacleLeft>850){

        scored=false;

    }

},10);