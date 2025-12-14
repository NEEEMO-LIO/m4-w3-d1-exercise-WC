import { useState } from "react";

export default function MyComponent() {
  const [input, setInput] = useState("");

  return (
    <div>
      <h2>Register Form</h2>

      <input
        type="text"
        aria-label="register-input"
        value={input}
        onChange={(e) => setInput(e.target.value)}
      />

      <button>Submit</button>


      <p aria-label="input-value">{input}</p>
    </div>
  );
}