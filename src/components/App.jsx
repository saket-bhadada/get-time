import React, { useState } from "react";

function App() {
  setInterval(gettime, 1000);

  const now = new Date().toLocaleTimeString();
  const [time, settime] = useState(now);
  function gettime() {
    const newtime = new Date().toLocaleTimeString();
    settime(newtime);
  }

  return (
    <div className="container">
      <h1>{time}</h1>
      <button onClick={gettime}>Get Time</button>
    </div>
  );
}

export default App;
