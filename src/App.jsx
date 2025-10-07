import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'

function LogCalculator() {
  const [number, setNumber] = useState("");
  const [result, setResult] = useState(null);
  const [error, setError] = useState("");

  const calculateLog = () => {
    const num = parseFloat(number);
    if (isNaN(num) || num <= 0) {
      setError("Please enter a positive number.");
      setResult(null);
      return;
    }
    setError("");
    setResult({ type: "log", value: Math.log10(num).toFixed(6) });
  };

  const calculateLn = () => {
    const num = parseFloat(number);
    if (isNaN(num) || num <= 0) {
      setError("Please enter a positive number.");
      setResult(null);
      return;
    }
    setError("");
    setResult({ type: "ln", value: Math.log(num).toFixed(6) });
  };

  return (
    <div style={{ maxWidth: "400px", margin: "50px auto", fontFamily: "Arial, sans-serif" }}>
      <h2>Logarithm Calculator</h2>
      <input
        type="number"
        step="any"
        value={number}
        onChange={(e) => setNumber(e.target.value)}
        placeholder="Enter a positive number"
        style={{ width: "100%", padding: "8px", fontSize: "16px" }}
      />
      <div style={{ marginTop: "10px" }}>
        <button
          onClick={calculateLog}
          style={{
            padding: "10px 20px",
            fontSize: "16px",
            cursor: "pointer",
            marginRight: "10px",
          }}
        >
          log₁₀
        </button>
        <button
          onClick={calculateLn}
          style={{
            padding: "10px 20px",
            fontSize: "16px",
            cursor: "pointer",
          }}
        >
          ln
        </button>
      </div>

      {error && <p style={{ color: "red", marginTop: "15px" }}>{error}</p>}

      {result && (
        <p style={{ marginTop: "20px", fontSize: "18px" }}>
          {result.type === "log" ? (
            <>
              <strong>log₁₀({number}) = </strong> {result.value}
            </>
          ) : (
            <>
              <strong>ln({number}) = </strong> {result.value}
            </>
          )}
        </p>
      )}
    </div>
  );
}

export default LogCalculator;
