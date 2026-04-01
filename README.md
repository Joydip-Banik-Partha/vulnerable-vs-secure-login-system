# Vulnerable vs Secure Login System

An enterprise‑grade, risk‑based authentication system that demonstrates how
modern organizations design secure login flows using adaptive security,
explainable decisions, and continuous risk evaluation.

This project contrasts an intentionally vulnerable login flow with a
Google/Microsoft‑style secure implementation.

---

## Why This Project Matters

Traditional login systems rely on static checks.
Modern security systems evaluate behavior, context, and risk.

This project demonstrates:
- Risk‑based authentication
- Adaptive security controls
- Step‑up verification
- Device trust & geo‑risk
- Continuous session monitoring
- Behavioral anomaly detection
- Explainable security decisions

---

## System Architecture

### Vulnerable Mode
Demonstrates insecure design:
- No rate limiting
- Unlimited attempts
- No bot detection
- No logging
- No session awareness

### Secure Mode
Implements adaptive security:
- Behavioral risk scoring
- Step‑up verification
- Device trust simulation
- Geographic risk simulation
- Continuous session security
- Anomaly detection
- Audit & decision logs

---

## Risk Signals Used

- Submission timing (bot detection)
- Failed login attempts
- Input interaction patterns
- Device profile changes
- Geographic trust level
- Session behavior deviation

Each signal contributes to a cumulative risk score.

---

## Decision Policy

| Risk Score | Action |
|----------|--------|
| < 40 | ALLOW |
| 40–69 | STEP‑UP verification |
| ≥ 70 | BLOCK |
| ≥ 5 failures | LOCK |
| Anomalous session | TERMINATE |

---

## Continuous Authentication

Risk evaluation does not stop after login.
Session activity continues to be monitored and access is revoked when trust changes.

This models Zero Trust architecture.

---

## Explainability

Every decision is logged with:
- Timestamp
- Decision type
- Risk score
- Reasons

Logs are append‑only to preserve audit integrity.

---

## Safety & Ethics

This project:
- Uses no real geolocation
- Uses no IP tracking
- Uses no exploitation
- Is fully simulated and ethical

---

## Real‑World Relevance

Concepts map directly to:
- Google BeyondCorp
- Microsoft Entra ID
- Cloud identity security
- SOC / Blue‑Team tooling

---

## Roles This Project Targets

- Security Engineer
- Cloud Security Engineer
- Identity Engineer
- Application Security Engineer
- SOC Analyst

---

## How to Run

```bash
npm install
npm run dev