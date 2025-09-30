let startTime = 0;
let elapsedTime = 0;
let timer = null;
let running = false;
let lapCount = 0;

function updateDisplay() {
    let time = elapsedTime;

    let hours = Math.floor(time / (1000 * 60 * 60));
    let minutes = Math.floor((time / (1000 * 60)) % 60);
    let seconds = Math.floor((time / 1000) % 60);
    let milliseconds = Math.floor(time % 1000);

    let h = hours < 10 ? "0" + hours : hours;
    let m = minutes < 10 ? "0" + minutes : minutes;
    let s = seconds < 10 ? "0" + seconds : seconds;
    let ms = Math.floor(milliseconds / 10).toString().padStart(2, "0"); // ✅ 2-digit ms

    document.getElementById("display").innerText = `${h}:${m}:${s}:${ms}`;
}

function stopwatch() {
    elapsedTime = Date.now() - startTime;
    updateDisplay();
}

function toggleTimer() {
    let btn = document.querySelector(".btn");
    if (!running) {
        startTime = Date.now() - elapsedTime; // resume from where it stopped
        timer = setInterval(stopwatch, 10);
        btn.innerText = "Stop"; 
        document.getElementById("status").innerText = "running";
        running = true;
    } else {
        clearInterval(timer);
        timer = null;
        btn.innerText = "Start";
        document.getElementById("status").innerText = "stopped";
        running = false;
    }
}

function resetTimer() {
    clearInterval(timer);
    elapsedTime = 0;
    updateDisplay();
    let btn = document.querySelector(".btn");
    btn.innerText = "Start";
    running = false;
    document.getElementById("status").innerText = "clear";
    document.getElementById("laps").innerHTML = "";
    lapCount = 0; // reset lap counter
}

function lapTime() {
    if (!running) return;
    lapCount++;
    let lapTimeElem = document.getElementById("laps");
    let li = document.createElement("li");
    li.innerHTML = `<span>Lap ${lapCount}:</span> <span>${document.getElementById("display").innerText}</span>`;
    lapTimeElem.appendChild(li);
}

function toggleTheme() {
    document.body.classList.toggle("dark");
    document.body.classList.toggle("light");
}
  