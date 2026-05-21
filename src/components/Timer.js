import { useState } from "react";

function Timer() {
  const [seconds, setSeconds] = useState(0);
  const [running, setRunning] = useState(false);
  const [intervalId, setIntervalId] = useState(null);

  function startTimer() {
    if (running) return;
    let id = setInterval(function() {
      setSeconds(function(prev) { return prev + 1; });
    }, 1000);
    setIntervalId(id);
    setRunning(true);
  }

  function stopTimer() {
    clearInterval(intervalId);
    setRunning(false);
  }

  function resetTimer() {
    clearInterval(intervalId);
    setRunning(false);
    setSeconds(0);
  }

  function formatTime() {
    let mins = Math.floor(seconds / 60);
    let secs = seconds % 60;
    return (
      (mins < 10 ? "0" + mins : mins) + ":" +
      (secs < 10 ? "0" + secs : secs)
    );
  }

  return (
    <div className="timer">
      <h4>Timer</h4>
      <p className="timer-display">{formatTime()}</p>
      <div className="timer-buttons">
        <button className="start" onClick={startTimer}>Start</button>
        <button className="stop" onClick={stopTimer}>Stop</button>
        <button className="reset" onClick={resetTimer}>Reset</button>
      </div>
    </div>
  );
}

export default Timer;