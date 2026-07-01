// ============================================================
// STEP 1: Grab all the HTML elements we need to control
// ============================================================
const display   = document.getElementById('display');
const startBtn   = document.getElementById('startBtn');
const pauseBtn   = document.getElementById('pauseBtn');
const lapBtn     = document.getElementById('lapBtn');
const resetBtn   = document.getElementById('resetBtn');
const lapList    = document.getElementById('lapList');

// ============================================================
// STEP 2: Set up variables to track time
// ============================================================
let timerInterval = null;   // will hold our setInterval so we can stop it later
let elapsedTime = 0;        // total time passed, in milliseconds
let startTime = 0;          // timestamp of when Start/Resume was pressed
let lapCount = 0;           // how many laps recorded so far

// ============================================================
// STEP 3: Helper function - turns milliseconds into "00:00:00" text
// ============================================================
function formatTime(ms) {
  const totalSeconds = Math.floor(ms / 1000);
  const minutes = Math.floor(totalSeconds / 60);
  const seconds = totalSeconds % 60;
  const centiseconds = Math.floor((ms % 1000) / 10); // 2-digit fraction of a second

  // padStart(2, '0') makes sure we always show 2 digits, e.g. "05" not "5"
  const mm = String(minutes).padStart(2, '0');
  const ss = String(seconds).padStart(2, '0');
  const cc = String(centiseconds).padStart(2, '0');

  return `${mm}:${ss}:${cc}`;
}

// ============================================================
// STEP 4: START button
// ============================================================
startBtn.addEventListener('click', function () {
  // Record the exact moment we started (or resumed)
  startTime = Date.now() - elapsedTime;

  // Update the display every 10 milliseconds for a smooth-looking timer
  timerInterval = setInterval(function () {
    elapsedTime = Date.now() - startTime;
    display.textContent = formatTime(elapsedTime);
  }, 10);

  // Button states: once running, disable Start, enable Pause/Lap
  startBtn.disabled = true;
  pauseBtn.disabled = false;
  lapBtn.disabled = false;
  resetBtn.disabled = false;
});

// ============================================================
// STEP 5: PAUSE button
// ============================================================
pauseBtn.addEventListener('click', function () {
  clearInterval(timerInterval); // stops the timer from updating

  // Button states: allow resuming with Start, disable Pause/Lap while paused
  startBtn.disabled = false;
  pauseBtn.disabled = true;
  lapBtn.disabled = true;
});

// ============================================================
// STEP 6: LAP button
// ============================================================
lapBtn.addEventListener('click', function () {
  lapCount++;

  // Create a new list item showing the lap number and current time
  const lapItem = document.createElement('li');
  lapItem.innerHTML = `<span>Lap ${lapCount}</span> <span>${formatTime(elapsedTime)}</span>`;

  // Add newest lap to the top of the list
  lapList.prepend(lapItem);
});

// ============================================================
// STEP 7: RESET button
// ============================================================
resetBtn.addEventListener('click', function () {
  clearInterval(timerInterval);

  // Put all variables back to their starting values
  elapsedTime = 0;
  lapCount = 0;
  display.textContent = '00:00:00';
  lapList.innerHTML = '';

  // Button states: back to the very beginning
  startBtn.disabled = false;
  pauseBtn.disabled = true;
  lapBtn.disabled = true;
});

// ============================================================
// STEP 8: Set the initial button states when the page loads
// ============================================================
pauseBtn.disabled = true;
lapBtn.disabled = true;
