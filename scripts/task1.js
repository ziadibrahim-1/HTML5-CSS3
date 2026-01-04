

let vid = document.getElementById("vid");
let ProgressBar = document.getElementById("progress");
let time = document.getElementById("time");

function playVid() {
    vid.play();
}

function pauseVid() {
    vid.pause();
}

function Backfast() {
    vid.currentTime -= 10;
}

function Back() {
    vid.currentTime -= 2;
}


function ForwardFast() {
    vid.currentTime += 10;
}
function Forward() {
    vid.currentTime += 2;
}

function changeVolume() {
    vid.volume = document.getElementById("volume").value / 100;
}
function toggleMute() {
    vid.muted = !vid.muted;
}

function changeSpeed(speed) {
    vid.playbackRate = speed;
}

vid.addEventListener("loadedmetadata", function () {
    let durationMin = Math.floor(vid.duration / 60);
    let durationSec = Math.floor(vid.duration % 60);

    if (durationSec < 10) durationSec = "0" + durationSec;

    time.textContent = "0:00 / " + durationMin + ":" + durationSec;
});

vid.addEventListener("timeupdate", function () {
    let currentMin = Math.floor(vid.currentTime / 60);
    let currentSec = Math.floor(vid.currentTime % 60);

    if (currentSec < 10) currentSec = "0" + currentSec;

    let durationMin = Math.floor(vid.duration / 60);
    let durationSec = Math.floor(vid.duration % 60);
    if (durationSec < 10) durationSec = "0" + durationSec;

    time.textContent =
        currentMin + ":" + currentSec + " / " +
        durationMin + ":" + durationSec;
    ProgressBar.value = (vid.currentTime / vid.duration) * 100;
});


ProgressBar.addEventListener("input", function () {
    vid.currentTime = (ProgressBar.value / 100) * vid.duration;
});
