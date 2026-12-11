const canvas = document.getElementById("canvas");
const btn = document.getElementById("action-button");

btn.style.left = "300px";
btn.style.top = "300px";

// console.log(btn.offsetHeight);
// console.log(typeof Number(btn.style.height.replace("px", "")));

let canvasHeight = canvas.offsetHeight;
let canvasWidth = canvas.offsetWidth;
console.log(`${canvasWidth}x${canvasHeight}`);

const offsetC = 20;
const offsetMut = offsetC * 2;

let randOffset = Math.floor(Math.random() * offsetMut);
console.log(randOffset);

canvas.addEventListener("mousemove", (e) => {
  let mouseX = `${e.pageX}`;
  let mouseY = `${e.pageY}`;

  let btnX = Number(btn.style.top.replace("px", ""));
  let btnY = Number(btn.style.left.replace("px", ""));

  let btnHeight = btn.offsetHeight;
  let btnWidth = btn.offsetWidth;

  // hit detection logic
  if (
    mouseY >= btnX + (offsetC - randOffset) &&
    mouseX >= btnY + (offsetC - randOffset) &&
    mouseY <= btnX + btnHeight + (offsetC - randOffset) &&
    mouseX <= btnY + btnWidth + (offsetC - randOffset)
  ) {
    randOffset = Math.floor(Math.random() * offsetMut);
    console.log(randOffset);
    btn.style.display = "none";
    let randX = Math.floor(Math.random() * (canvasWidth - btnWidth));
    let randY = Math.floor(Math.random() * (canvasHeight - btnHeight));
    btn.style.left = `${randX}px`;
    btn.style.top = `${randY}px`;
    btn.style.display = "block";
  }
});

btn.addEventListener("click", () => {
  console.log("clicked!");
});
