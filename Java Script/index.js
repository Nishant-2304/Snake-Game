//Constant Variables
let inputDir = {x:0, y:0};
let foodSound = new Audio('Food.mp3');
let gameOverSound = new Audio('GameOver.mp3');
let birthSound = new Audio('Rebirth.mp3');
let musicSound = new Audio('GameSound.mp3');
let movementSound = new Audio('Heart.mp3')
let speed =12;
let score = 0;
let lastPaintTime = 0;
let snakeArr = [
    {x:13, y: 15}
]
food = {x:6, y: 7};


//Functions
function main(ctime){
    window.requestAnimationFrame(main);
    //console.log(ctime)
    if ((ctime - lastPaintTime)/1000 < 1/speed){
        return;
    }
    lastPaintTime = ctime;
    gameEngine()
}

function isCollision(snake){
    //Bumping into yourself
    for (let i = 1; i < snakeArr.length; i++) {
        if(snake[i].x === snake[0].x && snake[i].y === snake[0].y){
            return true;
        }
    }
    if (snake[0].x >= 30 || snake[0].x<= 0 ||    snake[0].y >= 30 || snake[0].y<= 0){
        return true;
    }
        
}

function gameEngine(){
    //Part1: Updating the snake array and food
    if (isCollision(snakeArr)){
        gameOverSound.play();
        musicSound.pause();
        inputDir = {x:0, y:0};
        alert("Game Over! Press any key to play again.");
        snakeArr = [{x:13, y:15}];
        gameOverSound.pause();
        musicSound.pause();
        birthSound.play();
        score = 0;
        musicSound.play()
    }   

    //After eating food
    if(snakeArr[0].y === food.y && snakeArr[0].x === food.x){
        foodSound.play()
        score += 1;
        if(score> highscore){
            highscoreval = score;
            localStorage.setItem("highscore", JSON.stringify(highscoreval));
            highscoreBox.innerHTML = "Highscore" + highscoreval;
        }
        scoreBox.innerHTML = "Score: " + score;
        snakeArr.unshift({x: snakeArr[0].x + inputDir.x, y: snakeArr[0].y + inputDir.y})
        let a = 2;
        let b = 18;
        food = {x: Math.round(a + (b-a)*Math.random()), y: Math.round(a + (b-a)*Math.random())}
    }

    //Moving the snake
    for(let i = snakeArr.length - 2; i >= 0; i --){
        snakeArr[i+1] = {...snakeArr[i]}

    }

    snakeArr[0].x += inputDir.x;
    snakeArr[0].y += inputDir.y

    //Part2: Display the snake and food
        //Display snake
        board.innerHTML = "";
        snakeArr.forEach((e, index) =>{
        snakeElement = document.createElement('div');
        snakeElement.style.gridRowStart = e.y;
        snakeElement.style.gridColumnStart = e.x;
        if (index === 0){
            snakeElement.classList.add('head');
        }
        else{
            snakeElement.classList.add('snake');
        }
        board.appendChild(snakeElement);
    });
        //Display food
        foodElement = document.createElement('div');
        foodElement.style.gridRowStart = food.y;
        foodElement.style.gridColumnStart = food.x;
        foodElement.classList.add('food')
        board.appendChild(foodElement);
}

//Main logic
let highscore = localStorage.getItem("highscore")
if (highscore === null){
    highscoreval = 0;
    localStorage.setItem("highscore", JSON.stringify(highscoreval));
}
else{
    highscoreval = JSON.parse(highscore);
    highscoreBox.innerHTML = "High score: " + highscore;
}
window.requestAnimationFrame(main);
window.addEventListener('keydown', e=>{
    inputDir = {x:0, y:1}//Starts The Game
    movementSound.play();
    switch(e.key){
        case "ArrowUp":
            console.log("Arrow Up");
            inputDir.x = 0;
            inputDir.y = -1;
            break;
        case "ArrowDown":
            console.log("Arrow Down");
            inputDir.x = 0;
            inputDir.y = 1;
            break;
        case "ArrowRight":
            console.log("Arrow Right");
            inputDir.x = 1;
            inputDir.y = 0;
            break;
        case "ArrowLeft":
            console.log("Arrow Left");
            inputDir.x = -1;
            inputDir.y = 0;
            break;
        default:

            break;
    
    }
})