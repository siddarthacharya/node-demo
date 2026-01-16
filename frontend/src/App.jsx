import { useState } from "react";

function App() {
  const [text, setText] = useState("");

  const saveName = async () => {
    await fetch("http://localhost:5000/api/name", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ name: "I am Siddartha" })
    });
  };

  const getName = async () => {
    const res = await fetch("http://localhost:5000/api/name");
    const data = await res.json();
    setText(data.message);
  };

  return (
    <div style={{ padding: 40 }}>
      <button onClick={saveName}>Save Name</button>
      <button onClick={getName} style={{ marginLeft: 10 }}>
        Get Name
      </button>

      <p>{text}</p>
    </div>
  );
}

export default App;
