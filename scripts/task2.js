
let red = document.getElementById("red");
let green = document.getElementById("green");
let blue = document.getElementById("blue");
let text = document.getElementById("text");

function changeColor() {
    let r = red.value;
    let g = green.value;
    let b = blue.value;
    text.style.color = `rgb(${r}, ${g}, ${b})`;
}

    red.addEventListener("input", changeColor);
    green.addEventListener("input", changeColor);
    blue.addEventListener("input", changeColor);