# LinkSphere Architecture Design

This document details the multi-tiered server architecture of the LinkSphere Link Intelligence Platform.

---

## 1. Overview System Topology

LinkSphere operates on a decoupled design composed of:
1. **Frontend App (Next.js)**: Client console for workspace management, QR customizer, timeline inspecting, and 3D globe visualization.
2. **REST API Gateway (Nginx)**: Route segregation, SSL termination, and reverse-proxying.
3. **Core API Server (Flask)**: Processes user auth, manages link collections, issues API credentials, and serves analytics aggregations.
4. **Cache & Buffer Layer (Redis)**: Caches URL redirections for high-speed resolution, handles WAF rate limiting buckets, and buffers celery task queues.
5. **Worker Daemon (Celery)**: Asynchronous pings to check redirect health, fit forecasting regression curves, and dispatch webhook notifications.
6. **Data Store (MongoDB)**: Document collection clustering.

---

## 2. Redirection Data Flow (The Redirection Router)

Redirection latency is the primary performance metric. The redirection pipeline is optimized to bypass MongoDB disk accesses using Redis key caches:

```
Client Click ➔ HTTP Request /alias
    │
    ├── [Step 1] Gateway Rate Limiter (Redis Token Bucket Check)
    │     ├── Under Limit: Continue
    │     └── Over Limit: Return HTTP 429 Too Many Requests
    │
    ├── [Step 2] Check Redis Cache for Redirect Key ("alias:<alias>")
    │     ├── Cache HIT: Return HTTP 302 with cached target URL (Latency: <3ms)
    │     └── Cache MISS: Query MongoDB
    │
    ├── [Step 3] MongoDB Read & Validate Status
    │     ├── Check Expiration date
    │     ├── Check Password requirement (Trigger Password form response if protected)
    │     ├── Check Temp link flag (Queue Celery deletion job on click)
    │     └── Target Not Found: Return HTTP 404
    │
    ├── [Step 4] Write to Cache & Async Analytics Log
    │     ├── Set Redis key "alias:<alias>" with target (TTL: 1 hour)
    │     └── Push raw click session payload to Celery queue
    │
    └── [Step 5] Send HTTP 302 Redirection Redirect
```

---

## 3. Asynchronous Pipeline Queue (Celery Worker Tasks)

Heavy tasks are delegated to background workers to prevent thread blocking:

### A. Health Monitoring Check (`health_checks`)
- Interval: Daily or manual trigger.
- Task details:
  1. Iterates through the active links collection.
  2. Sends lightweight HTTP `HEAD` requests to verify target status (pings, response speed, redirects loops).
  3. Validates SSL certificate expiration dates.
  4. Updates document status fields (`Healthy`, `Warning`, `Critical`).

### B. Traffic Forecasting Model (`forecasting_jobs`)
- Interval: Every 6 hours.
- Task details:
  1. Queries aggregated click collections for historical counts.
  2. Trains a Least-Squares Linear or Polynomial Regression model using `scikit-learn` in Python.
  3. Predicts traffic values for the next 24 hours and 7 days.
  4. Saves prediction coefficients to the `predictions` collection.

### C. Webhook attribution dispatchers (`journey_webhooks`)
- Trigger: Clicking conversion targets on redirected destination pages.
- Task details:
  1. Assembles visitor click-stream timeline metadata.
  2. Dispatches payload to user-configured endpoint webhooks.
