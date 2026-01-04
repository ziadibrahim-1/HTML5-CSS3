
let canvas = document.getElementById("myCanvas");
let ctx = canvas.getContext("2d");

let x1 = 50;
let y1 = 50;
let x2 = 100;
let y2 = 100;

let interval = setInterval(drawLine, 20);

function drawLine() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);

    ctx.beginPath();
    ctx.moveTo(x1, y1);
    ctx.lineTo(x2, y2);
    ctx.strokeStyle = "darkred";
    ctx.lineWidth = 6;
    ctx.stroke();

    x2 += 5;
    y2 += 5;

    if (x2 >= canvas.width || y2 >= canvas.height) {
        clearInterval(interval);
        alert("animation end");
    }
}