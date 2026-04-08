import { useState } from "react";

function App() {
  const [message, setMessage] = useState("");

  const callBackend = async () => {
    try {
      const res = await fetch("http://localhost:5000/api/hello");
      const data = await res.json();
      setMessage(data.message);
    } catch (err) {
      console.error(err);
    }
  };

  return (
    <div style={{ textAlign: "center", marginTop: "50px" }}>
      <h1></h1>

      <button onClick={callBackend}>
        Call Backend API
      </button>

      <p>{message}</p>
    </div>
  );
}

export default App;