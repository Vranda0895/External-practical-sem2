import React, { useState } from "react";

function App() {
  const [principal, setPrincipal] = useState("");
  const [rate, setRate] = useState("");
  const [time, setTime] = useState("");
  const [interest, setInterest] = useState(null);

  const calculateSI = () => {
    if (principal && rate && time) {
      const si = (principal * rate * time) / 100;
      setInterest(si);
    } else {
      setInterest("Please enter all values");
    }
  };

  return (
    <div style={{ textAlign: "center", marginTop: "50px" }}>
      <h2>Simple Interest Calculator</h2>

      <input
        type="number"
        placeholder="Enter Principal"
        value={principal}
        onChange={(e) => setPrincipal(e.target.value)}
      />
      <br /><br />

      <input
        type="number"
        placeholder="Enter Rate (%)"
        value={rate}
        onChange={(e) => setRate(e.target.value)}
      />
      <br /><br />

      <input
        type="number"
        placeholder="Enter Time (years)"
        value={time}
        onChange={(e) => setTime(e.target.value)}
      />
      <br /><br />

      <button onClick={calculateSI}>Calculate</button>
      <br /><br />

      {interest !== null && <h3>Simple Interest: {interest}</h3>}
    </div>
  );
}

export default App;
