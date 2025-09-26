import React, { useState, useEffect } from "react";

function App() {
  const [time, setTime] = useState(0);       // time in ms
  const [running, setRunning] = useState(false);
  const [laps, setLaps] = useState([]);      // store lap times

  useEffect(() => {
    let timer;
    if (running) {
      timer = setInterval(() => {
        setTime(prev => prev + 10); // increase 10 ms
      }, 10);
    }
    return () => clearInterval(timer);
  }, [running]);

  const start = () => setRunning(true);
  const stop = () => setRunning(false);
  const reset = () => {
    setRunning(false);
    setTime(0);
    setLaps([]);
  };
  const lap = () => {
    if (running) setLaps([...laps, time]);
  };

  // format time without slice
  const formatTime = (t) => {
    const minutes = Math.floor(t / 60000);
    const seconds = Math.floor((t % 60000) / 1000);
    const milliseconds = Math.floor((t % 1000) / 10);
    return minutes + " : " + seconds + " : " + milliseconds;
  };

  // minimal styles
  const box = { textAlign: "center", marginTop: "50px", fontFamily: "Arial" };
  const btn = { margin: "5px", padding: "8px 12px" };
  const lapStyle = { textAlign: "left", display: "inline-block", marginTop: "20px" };

  return (
    <div style={box}>
      <h1>⏱ Stopwatch</h1>
      <h2>{formatTime(time)}</h2>
      <div>
        <button style={btn} onClick={start}>Start</button>
        <button style={btn} onClick={stop}>Stop</button>
        <button style={btn} onClick={reset}>Reset</button>
        <button style={btn} onClick={lap}>Lap</button>
      </div>

      <div style={lapStyle}>
        <h3>Laps</h3>
        {laps.length === 0 ? <p>No laps</p> : (
          <ul>
            {laps.map((lapTime, index) => (
              <li key={index}>Lap {index + 1}: {formatTime(lapTime)}</li>
            ))}
          </ul>
        )}
      </div>
    </div>
  );
}

export default App;
