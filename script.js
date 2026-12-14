const canvas = document.getElementById("canvas");
const btn = document.getElementById("action-button");
const startBtn = document.getElementById("start-button");
const scoreEle = document.getElementById("score");
const timeEle = document.getElementById("time");

let score = 0;
scoreEle.innerText = score;

let time = 20;
timeEle.innerText = time;

canvas.style.display = "none";

let winHeight = window.innerHeight;
let canvasTop = canvas.offsetTop;
canvas.style.height = `${winHeight - canvasTop}px`;

btn.style.left = "100px";
btn.style.top = "100px";

// console.log(btn.offsetHeight);
// console.log(typeof Number(btn.style.height.replace("px", "")));

let canvasHeight = canvas.offsetHeight;
let canvasWidth = canvas.offsetWidth;

const offsetC = 20;
const offsetMut = offsetC * 2;

let randOffset = Math.floor(Math.random() * offsetMut);

let btnHeight = btn.offsetHeight;
let btnWidth = btn.offsetWidth;

const moveBtn = () => {
  let randX = Math.floor(Math.random() * (canvasWidth - btnWidth));
  let randY = Math.floor(Math.random() * (canvasHeight - btnHeight));
  if (randY < canvasTop) randY = canvasTop;
  if (randX > canvasWidth) randX = randX - btnWidth;
  btn.style.left = `${randX}px`;
  btn.style.top = `${randY}px`;
};

canvas.addEventListener("mousemove", (e) => {
  let mouseX = `${e.pageX}`;
  let mouseY = `${e.pageY}`;

  let btnY = Number(btn.style.top.replace("px", ""));
  let btnX = Number(btn.style.left.replace("px", ""));

  // hit detection logic
  if (
    mouseY >= btnY + (offsetC - randOffset) &&
    mouseX >= btnX + (offsetC - randOffset) &&
    mouseY <= btnY + btnHeight + (offsetC - randOffset) &&
    mouseX <= btnX + btnWidth + (offsetC - randOffset)
  ) {
    randOffset = Math.floor(Math.random() * offsetMut);
    moveBtn();
  }
});

btn.addEventListener("click", () => {
  score++;
  scoreEle.innerText = score;
  moveBtn();
});

startBtn.addEventListener("click", () => {
  score = 0;
  scoreEle.innerText = score;
  startBtn.style.display = "none";
  time = 20;
  timeEle.innerText = time;
  canvas.style.display = "block";
  winHeight = window.innerHeight;
  canvasTop = canvas.offsetTop;
  canvas.style.height = `${winHeight - canvasTop}px`;

  canvasHeight = canvas.offsetHeight;
  canvasWidth = canvas.offsetWidth;

  btnHeight = btn.offsetHeight;
  btnWidth = btn.offsetWidth;

  // Timer loop
  let timerID = setInterval(() => {
    if (time == 0) {
      clearInterval(timerID);
      canvas.style.display = "none";
      startBtn.style.display = "block";
    } else {
      time--;
      timeEle.innerText = time;
    }
  }, 1000);
});
