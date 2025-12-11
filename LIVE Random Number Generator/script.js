let numberInterval = null;
let progressInterval = null;

let running = false;
let progress = 0;

// START
document.getElementById("startBtn").onclick = function () {
    if (running) return;
    running = true;
    document.getElementById("status").textContent = "Running";

    // Number generator
    numberInterval = setInterval(() => {
        let rand = Math.floor(Math.random() * 100);
        document.getElementById("numberBox").textContent = rand;
    }, 1000);

    // Progress circle
    progressInterval = setInterval(() => {
        progress++;
        if (progress > 100) {
            stopAll();
            document.getElementById("status").textContent = "Completed ✔";
            return;
        }
        updateCircle(progress);
    }, 100);
};

// STOP
document.getElementById("stopBtn").onclick = function () {
    stopAll();
    document.getElementById("status").textContent = "Paused";
};

// RESET
document.getElementById("resetBtn").onclick = function () {
    stopAll();
    progress = 0;
    document.getElementById("numberBox").textContent = 0;
    updateCircle(0);
    document.getElementById("status").textContent = "Idle";
};

// STOP FUNCTION
function stopAll() {
    running = false;
    clearInterval(numberInterval);
    clearInterval(progressInterval);
}

// UPDATE CIRCLE
function updateCircle(value) {
    let angle = value * 3.6;
    document.querySelector(".outer").style.background =
        `conic-gradient(#00ffaa ${angle}deg, #1b1b1b ${angle}deg)`;

    document.getElementById("progressText").textContent = value + "%";
}