import { useState } from "react";
import LoginVulnerable from "./components/LoginVulnerable";
import LoginSecure from "./components/LoginSecure";

export default function App() {
  const [mode, setMode] = useState("vulnerable");

  return (
    <div style={{ padding: "20px", fontFamily: "Arial" }}>
      <h2>Vulnerable vs Secure Login System</h2>

      <button onClick={() => setMode("vulnerable")}>
        Vulnerable Mode
      </button>

      <button onClick={() => setMode("secure")}>
        Secure Mode
      </button>

{mode === "secure" && <LoginSecure key="secure" />}
{mode === "vulnerable" && <LoginVulnerable key="vulnerable" />}

    </div>
  )
}