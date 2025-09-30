let [hours, minutes, seconds, milliseconds] = [0, 0, 0, 0];
let timer = null;
let running = false;

//Update Display //
function updateDisplay() {
    let h = hours < 10 ? "0" + hours : hours;
    let m = minutes < 10 ? "0" + minutes : minutes;
    let s = seconds < 10 ? "0" + seconds : seconds;
    let ms = milliseconds < 100 ? milliseconds.toString().padStart(3, "0") : milliseconds;
    document.getElementById("display").innerText = `${h}:${m}:${s}:${ms}`;
}

//Stopwatch functionality which calls every 10 milliseconds//
function stopwatch() {
    milliseconds += 10;
    if (milliseconds == 1000) {
        milliseconds = 0;
        seconds++;
        if (seconds == 60) {
            seconds = 0;
            minutes++;
            if (minutes == 60) {
                minutes = 0;
                hours++;
            }
        }
}
    updateDisplay();
}

//Start/Stop button functionality//
function toggleTimer() {
    let btn = document.querySelector(".btn");
    if (!running) {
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

//Reset button functionality//
function resetTimer() {
    clearInterval(timer);
    [hours, minutes, seconds, milliseconds] = [0, 0, 0, 0];
    updateDisplay();
    let btn = document.querySelector(".btn");
    btn.innerText = "Start";
    running = false;
    startTime = 0;
    elapsedTime = 0;
    lapCount = 0;
    //Clear laps on reset//
    document.getElementById("status").innerText = "clear";
    document.getElementById("laps").innerHTML = "";
}

//Lap button functionality//
let lapCount = 0;
function lapTime() {
    lapCount++;
        let lapTime = document.getElementById("laps");
        let li = document.createElement("li");
        li.innerHTML =`<span>Lap ${lapCount}:</span> <span>${document.getElementById("display").innerText}</span>`;
        lapTime.appendChild(li);

}

//Theme toggle functionality//
function toggleTheme() {
    document.body.classList.toggle("dark");
    document.body.classList.toggle("light");
}