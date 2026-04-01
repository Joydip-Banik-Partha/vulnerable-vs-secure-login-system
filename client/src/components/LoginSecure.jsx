import { useState } from "react";
import { secureLogin, assessRisk } from "../secureAuth";

export default function LoginSecure() {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [attempts, setAttempts] = useState(0);
  const [result, setResult] = useState("");
  const [logs, setLogs] = useState([]);
  const [startTime] = useState(Date.now());
  const [typed, setTyped] = useState(false);
  const [requireVerify, setRequireVerify] = useState(false);
  const [verified, setVerified] = useState(false);

  const [sessionActive, setSessionActive] = useState(false);
  const [sessionRisk, setSessionRisk] = useState(0);
  const [baselineRisk, setBaselineRisk] = useState(null);

  const [deviceId] = useState(
    navigator.userAgent + "-" + screen.width + "x" + screen.height
  );
  const [location] = useState("UNKNOWN");

  const submit = () => {
    const elapsedMs = Date.now() - startTime;

    const risk = assessRisk({
      elapsedMs,
      attempts,
      botFlag: !typed,
      deviceId,
      location
    });

    if (risk.score >= 40 && risk.score < 70 && !verified) {
      setRequireVerify(true);
      setResult("Additional verification required");
      setLogs(prev => [
        ...prev,
        {
          time: new Date().toLocaleTimeString(),
          event: "STEP-UP REQUIRED",
          details: risk
        }
      ]);
      return;
    }

    const response = secureLogin(username, password, attempts, risk);

    if (response.success) {
      setAttempts(0);
      setRequireVerify(false);
      setVerified(false);
      setSessionActive(true);
      setSessionRisk(0);
      setBaselineRisk(response.risk.score);
    } else {
      setAttempts(attempts + 1);
    }

    setResult(response.message);

    setLogs(prev => [
      ...prev,
      {
        time: new Date().toLocaleTimeString(),
        event: response.decision,
        details: response.risk
      }
    ]);
  };

  const simulateSessionActivity = () => {
    const increase = Math.floor(Math.random() * 30);
    const newRisk = sessionRisk + increase;
    setSessionRisk(newRisk);

    if (baselineRisk !== null && newRisk - baselineRisk >= 40) {
      setSessionActive(false);
      setResult("Session terminated due to anomalous behavior");
      setLogs(prev => [
        ...prev,
        {
          time: new Date().toLocaleTimeString(),
          event: "ANOMALY DETECTED",
          details: {
            score: newRisk,
            reasons: ["Behavior deviated from baseline"]
          }
        }
      ]);
      return;
    }

    if (newRisk >= 60) {
      setSessionActive(false);
      setResult("Session terminated due to elevated risk");
    }
  };

  return (
    <div>
      <h3>Secure Login</h3>

      <p>Failed Attempts: {attempts}</p>

      <input
        placeholder="Username"
        value={username}
        onChange={e => {
          setUsername(e.target.value);
          setTyped(true);
        }}
      />

      <input
        type="password"
        placeholder="Password"
        value={password}
        onChange={e => {
          setPassword(e.target.value);
          setTyped(true);
        }}
      />

      {requireVerify && (
        <label>
          <input
            type="checkbox"
            checked={verified}
            onChange={e => setVerified(e.target.checked)}
          />
          I am human
        </label>
      )}

      <br />

      <button onClick={submit}>Login</button>

      <p>{result}</p>

      {sessionActive && (
        <div>
          <h4>Active Session</h4>
          <p>Session Risk Score: {sessionRisk}</p>
          <button onClick={simulateSessionActivity}>
            Simulate Session Activity
          </button>
        </div>
      )}

      <h4>Decision Log</h4>
      <ul>
        {logs.map((log, i) => (
          <li key={i}>
            {log.time} — {log.event}
            <br />
            Risk Score: {log.details.score}
            <br />
            Reasons: {log.details.reasons.join(", ")}
          </li>
        ))}
      </ul>
    </div>
  )
}