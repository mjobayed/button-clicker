const canvas = document.getElementById("canvas");
const btn = document.getElementById("action-button");
const scoreEle = document.getElementById("score");
const timeEle = document.getElementById("time");

let score = 0;
scoreEle.innerText = score;

let time = 4;
timeEle.innerText = time;

let winHeight = window.innerHeight;
let canvasTop = canvas.offsetTop;
canvas.style.height = `${winHeight - canvasTop}px`;

btn.style.left = "300px";
btn.style.top = "300px";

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
  btn.style.left = `${randX}px`;
  btn.style.top = `${randY}px`;
};

canvas.addEventListener("mousemove", (e) => {
  let mouseX = `${e.pageX}`;
  let mouseY = `${e.pageY}`;

  let btnX = Number(btn.style.top.replace("px", ""));
  let btnY = Number(btn.style.left.replace("px", ""));

  // hit detection logic
  if (
    mouseY >= btnX + (offsetC - randOffset) &&
    mouseX >= btnY + (offsetC - randOffset) &&
    mouseY <= btnX + btnHeight + (offsetC - randOffset) &&
    mouseX <= btnY + btnWidth + (offsetC - randOffset)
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

// Timer loop
let timerID = setInterval(() => {
  if (time == 0) {
    clearInterval(timerID);
    canvas.style.display = "none";
  } else {
    time--;
    timeEle.innerText = time;
  }
}, 1000);
