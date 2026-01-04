
let shape = document.getElementById("shape");

    let isTop = true;
    let counter = 0;

    drawTopHalf();

    document.getElementById("svg").addEventListener("click", function () {
        counter++;

        if (counter >= 10) {
            drawFullCircle();
            return;
        }

        if (isTop) {
            drawBottomHalf();
        } else {
            drawTopHalf();
        }

        isTop = !isTop;
    });

    function drawTopHalf() {
        shape.setAttribute(
            "d",
            "M 100 100 A 50 50 0 0 1 200 100 L 200 100 Z"
        );
    }

    function drawBottomHalf() {
        shape.setAttribute(
            "d",
            "M 100 100 A 50 50 0 0 0 200 100 L 200 100 Z"
        );
    }

    function drawFullCircle() {
        shape.setAttribute(
            "d",
            "M 150 50 A 50 50 0 1 1 149.9 50 Z"
        );
        counter = 0;
    }