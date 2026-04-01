const users = {
  admin: {
    passwordHash: fakeHash("password123")
  }
};

export function assessRisk({ elapsedMs, attempts, botFlag, deviceId, location }) {
  let score = 0;
  const reasons = [];

  if (elapsedMs < 2000) {
    score += 40;
    reasons.push("Rapid submission");
  }

  if (attempts >= 3) {
    score += 25;
    reasons.push("Repeated failures");
  }

  if (botFlag) {
    score += 35;
    reasons.push("Bot-like interaction");
  }

  if (deviceId && deviceId.includes("Mobile")) {
    score += 10;
    reasons.push("Unfamiliar device profile");
  }

  if (location === "UNKNOWN") {
    score += 20;
    reasons.push("Unknown geographic location");
  }

  return { score, reasons };
}

export function secureLogin(username, password, attempts, risk) {
  if (risk.score >= 70) {
    return {
      success: false,
      message: "Login blocked due to high risk",
      decision: "BLOCK",
      risk
    };
  }

  if (!username || !password) {
    return { success: false, message: "Login failed", decision: "DENY", risk };
  }

  if (attempts >= 5) {
    return {
      success: false,
      message: "Account temporarily locked",
      decision: "LOCK",
      risk
    };
  }

  const user = users[username];
  if (!user) {
    return { success: false, message: "Login failed", decision: "DENY", risk };
  }

  const inputHash = fakeHash(password);
  if (inputHash === user.passwordHash) {
    return {
      success: true,
      message: "Login successful (secure)",
      decision: "ALLOW",
      risk
    };
  }

  return { success: false, message: "Login failed", decision: "DENY", risk };
}

function fakeHash(value) {
  let hash = 0;
  for (let i = 0; i < value.length; i++) {
    hash = (hash << 5) - hash + value.charCodeAt(i);
    hash |= 0;
  }
  return hash.toString(16);
}