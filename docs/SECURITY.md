# LinkSphere Security Architecture

This document describes the security protocols, policies, and hardening configurations implemented within the LinkSphere platform.

---

## 1. Authentication Layer & JWT Key Rotation

LinkSphere utilizes a strict JWT-based double-token verification lifecycle to prevent access token spoofing:

- **JWT Access Token**: Brief expiration limit (1 hour). Stored in HTTPOnly cookies or Authorization header.
- **JWT Refresh Token**: Long expiration limit (30 days). Used solely to request a fresh Access Token.
- **Rotation System**: When a client requests a token refresh, the server issues a new Access Token AND rotates the Refresh Token, invalidating the old refresh token inside the Redis blacklist.
- **Revocation**: Active user logouts explicitly blacklist the current Refresh Token inside the Redis cache table.

---

## 2. API Gateway WAF & Rate Limiting

To prevent automated URL scanning, brute-force routing probes, and DDoS exhaustion:

- **Global Limit**: Set to 60 requests per minute per IP address.
- **WAF Bucket Check**: Evaluated inside custom Redis rate-limiter check middleware.
- **HTTP 429 Throttle**: Clients exceeding limits are throttled for a 60-second cooldown window.

---

## 3. Cryptographic Enforcements & Hashes

- **Passwords**: Hashed using `bcrypt` with a work factor of 12 rounds to mitigate dictionary-based cracking.
- **API Tokens**: Workspace API keys (`ls_live_xxxx`) are cryptographically generated using a 32-byte secure random hexadecimal engine (`secrets.token_hex`).

---

## 4. Input Sanitization & Attack Countermeasures

### A. Cross-Site Scripting (XSS) Prevention
- Input strings mapped to destinations are parsed using regular expressions to strip out `<script>` tags, inline scripts, and HTML markups.
- Headers are hardened using `Flask-Talisman` to enforce Content Security Policies (CSP).

### B. NoSQL Query Injection Prevention
- MongoDB queries explicitly sanitize search keys, purging query control operators (`$`, `.`, `parent`) from JSON payloads before matching.

### C. Cross-Site Request Forgery (CSRF) Prevention
- Secure cookie flags (`SameSite=Strict`, `Secure`) are set on HTTP responses to prevent external domains from invoking session requests.

---

## 5. Security Vulnerability Disclosures

For issues, please email our engineering response desk: `security@linksphere.app`. We acknowledge and investigate all reports within 24 hours.
