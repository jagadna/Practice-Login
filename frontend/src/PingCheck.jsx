// src/PingCheck.jsx
import { useState } from "react";

export default function PingCheck() {
  const [message, setMessage] = useState("");

  async function handleClick() {
    try {
      const res = await fetch("http://localhost:8000/ping");
      const data = await res.json();
      // Be defensive: use data.message if present, otherwise stringify the whole response
      setMessage(data.message ?? JSON.stringify(data));
    } catch {
      setMessage("Error talking to backend");
    }
  }

  return (
    <div>
      <h2>Backend Ping Test</h2>
      <button onClick={handleClick}>Check backend</button>
      {message && <p>Response: {message}</p>}
    </div>
  );
}
