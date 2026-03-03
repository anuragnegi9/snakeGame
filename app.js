const board = document.querySelector(".board")
const startButton = document.querySelector(".start-btn")

const modal = document.querySelector(".modal")
const startGameModal = document.querySelector(".start-game")
const gameOverModal = document.querySelector(".game-over")
const restartButton = document.querySelector(".restart-btn")

const highScoreElement = document.querySelector("#high-score")
const scoreElement = document.querySelector("#score")
const timeElement = document.querySelector("#time")


let highScore = localStorage.getItem('highScore') || 0
let score = 0
let time = `00-00`

scoreElement.innerText = highScore

const blockHeight = 35
const blockWidth = 35
const cols = Math.floor(board.clientWidth / blockWidth)

const rows = Math.floor(board.clientHeight / blockHeight)

let intervalId = null
let timeIntervalId = null
let food = { x: Math.floor(Math.random() * rows), y: Math.floor(Math.random() * cols) }

const blocks = []
let snake = [{ x: 1, y: 3 }]
let direction = 'down'


for (let row = 0; row < rows; row++) {
  for (let col = 0; col < cols; col++) {
    const block = document.createElement("div")
    block.classList.add("block")
    board.appendChild(block)
    blocks[`${row}-${col}`] = block
  }
}

function render() {

  head = snake[0]
  blocks[`${food.x}-${food.y}`].classList.add("food")


  if (direction === "left") {
    head = { x: snake[0].x, y: snake[0].y - 1 }
  } else if (direction === "right") {
    head = { x: snake[0].x, y: snake[0].y + 1 }
  } else if (direction === "down") {
    head = { x: snake[0].x + 1, y: snake[0].y }
  } else if (direction === "up") {
    head = { x: snake[0].x - 1, y: snake[0].y }
  }


  //wall wrap 
  if (head.y < 0) {
    head.y = cols - 1
  } else if (head.y >= cols) {
    head.y = 0
  }

  if (head.x < 0) {
    head.x = rows - 1
  } else if (head.x >= rows) {
    head.x = 0
  }


  //snake kill 
  for (let i = 1; i < snake.length; i++) {
    if (snake[i].x === head.x && snake[i].y === head.y) {
      clearInterval(intervalId)
      modal.style.display = "flex"
      startGameModal.style.display = "none"
      gameOverModal.style.display = "flex"
      return
    }
  }

  //snake food
  snake.forEach(segment => {
    blocks[`${segment.x}-${segment.y}`].classList.remove("fill")
  })

  let ateFood = false

  if (head.x === food.x && head.y === food.y) {
    blocks[`${food.x}-${food.y}`].classList.remove("food")
    food = { x: Math.floor(Math.random() * rows), y: Math.floor(Math.random() * cols) }
    blocks[`${food.x}-${food.y}`].classList.add("food")
    score += 5
    scoreElement.innerText = score
    ateFood = true

    if (score > highScore) {
      highScore = score
      localStorage.setItem("highScore", highScore.toString())
    }


  }
  if (!ateFood) {
    snake.pop()
  }

  snake.unshift(head)


  snake.forEach(segment => {
    blocks[`${segment.x}-${segment.y}`].classList.add("fill")
  })
}



startButton.addEventListener("click", (event) => {
  modal.style.display = "none"
  intervalId = setInterval(() => {
    render()
  }, 160)
  timeIntervalId = setInterval(() => {
    let [min, sec] = time.split("-").map(Number)
    if (sec == 59) {
      min += 1
      sec = 0
    } else {
      sec += 1
    }

    time = `${min}-${sec}`
    timeElement.innerText = time
  }, 1000)
})

restartButton.addEventListener("click", restartGame)


function restartGame() {

  blocks[`${food.x}-${food.y}`].classList.remove("food")

  snake.forEach(segment => {
    blocks[`${segment.x}-${segment.y}`].classList.remove('fill')
  })

  score = 0
  time = `00-00`

  scoreElement.innerText = score
  timeElement.innerText = time
  highScoreElement.innerText = highScore

  modal.style.display = "none"
  snake = [{ x: 1, y: 3 }]
  food = { x: Math.floor(Math.random() * rows), y: Math.floor(Math.random() * cols) }
  intervalId = setInterval(() => {
    render()
  }, 190)
}
addEventListener('keydown',
  (event) => {
    if (event.key === "ArrowUp" && direction !== "down") {
      direction = "up"
    }
    else if (event.key === "ArrowDown" && direction !== "up") {
      direction = "down"
    }
    else if (event.key === "ArrowLeft" && direction !== "right") {
      direction = "left"
    }
    else if (event.key === "ArrowRight" && direction !== "left") {
      direction = "right"
    }
  })