const canvas = document.getElementById("canvas");
const btn = document.getElementById("action-button");

btn.style.left = "400px";
btn.style.top = "200px";

// console.log(btn.offsetHeight);
// console.log(typeof Number(btn.style.height.replace("px", "")));

canvas.addEventListener("mousemove", (e) => {
  let mouseX = `${e.pageX}`;
  let mouseY = `${e.pageY}`;

  let btnX = Number(btn.style.top.replace("px", ""));
  let btnY = Number(btn.style.left.replace("px", ""));

  let btnHeight = btn.offsetHeight;
  let btnWidth = btn.offsetWidth;

  if (
    mouseY >= btnX - 10 &&
    mouseX >= btnY - 10 &&
    mouseY <= btnX + btnHeight + 10 &&
    mouseX <= btnY + btnWidth + 10
  ) {
    btn.style.display = "none";
  }
});
