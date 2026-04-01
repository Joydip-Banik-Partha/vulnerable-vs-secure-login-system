import { useState } from "react";
import { vulnerableLogin } from "../vulnerableAuth";

export default function LoginVulnerable() {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [result, setResult] = useState("");

  const submit = () => {
    const response = vulnerableLogin(username, password);
    setResult(response.message);
  };

  return (
    <div>
      <h3>Vulnerable Login</h3>

      <p style={{ color: "red" }}>
        This mode demonstrates insecure login behavior.
      </p>

      <input
        placeholder="Username"
        value={username}
        onChange={e => setUsername(e.target.value)}
      />

      <input
        type="password"
        placeholder="Password"
        value={password}
        onChange={e => setPassword(e.target.value)}
      />

      <button onClick={submit}>Login</button>



       <ul>
       <li>No rate limiting</li>
       <li>Unlimited attempts</li>
       <li>Plain credential checks</li>
       </ul>


      <p>{result}</p>
    </div>
  );
}