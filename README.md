# 🌐 LinkSphere — Enterprise Link Intelligence Platform

> **Your Links. Your Universe.** LinkSphere is a production-grade, full-stack Link Intelligence Platform featuring smart redirection rules, journey event replays, real-time 3D global network visualizations, automated link health checks, developer API tokens, and predictive load forecasting.

---

## 🛠️ System Architecture

LinkSphere is designed using a microservices-based decoupled pattern with asynchronous workers for background tasks:

```mermaid
graph TD
    Client[Client Browser / Next.js] -->|HTTP / JSON| API_Gateway[API Gateway / Nginx]
    API_Gateway -->|Route APIs| Flask_App[Flask Core API Server]
    
    Flask_App -->|Read/Write Metadata| MongoDB[(MongoDB Cluster)]
    Flask_App -->|Cache & Rate Limit| Redis[(Redis Server)]
    Flask_App -->|Trigger Async Tasks| Celery[Celery Background Workers]
    
    Celery -->|Ping Checks| Target_URLs[Target Redirect Webpages]
    Celery -->|Scikit-Learn Forecast| MongoDB
```

* **Frontend**: Next.js 15, React, TypeScript, Tailwind CSS, Lucide icons, Recharts, Three.js, React Three Fiber.
* **Backend**: Flask Web Frame, Flask-JWT-Extended, validators, qrcode.
* **Database & Cache**: MongoDB (Persistent document store), Redis (Caching redirects and WAF token buckets).
* **Asynchronous Jobs**: Celery workers polling URL destination health, auditing redirect loops, and fitting prediction curves.
* **Machine Learning**: Scikit-Learn fitting Least-Squares and Polynomial Regression models to forecast next-week redirection traffic load.

---

## ✨ Features Breakdown

### 1. Digital Twin Globe
- An interactive 3D particle earth visualization.
- Tracks active visitor attribution streams in real-time.
- Click country markers to query regional latency details, peak traffic intervals, and device breakdowns.

### 2. Journey Replays
- Fully audit and replay visitor sessions.
- Logs full click-to-conversion timeline tracks (IP, user-agent, referrers, actions, conversion targets) to help marketing and development teams track visitor behavior.

### 3. Link Health Engine
- Background Celery task checkers continually scanning active redirect rules.
- Identifies redirect loops, 404 targets, and SSL certificate expiration dates.
- Reports status state metrics: `HEALTHY`, `WARNING`, `CRITICAL`.

### 4. Smart QR Studio
- Branded, colored, and framed QR code exports.
- Embed center logos, custom foreground/background gradients, and adjust code scales.
- Export as HD PNG, SVG Vector, or Print-ready PDF.

### 5. Developer API Keys
- Issue workspace secrets (`ls_live_xxxxx`) to integrate LinkSphere routing rules directly inside external command line scripts or pipelines.

---

## 🔒 Security Architecture

1. **Authentication**: JWT validation for route authorizations alongside Refresh Token rotation cycles.
2. **Access Control**: Workspace role hierarchy checks (`Owner`, `Admin`, `Editor`, `Viewer`).
3. **WAF Layer**: Custom Redis rate-limiter middleware protecting against brute-force redirect lookups (WAF block triggers at 60 requests/minute per IP).
4. **Input Sanitization**: XSS sanitization checks on link creation endpoints and CSRF tokens protection on forms.

---

## 🚀 Installation & Launch Guide

### Prerequisites
- Node.js 18+
- Python 3.10+
- MongoDB & Redis server active

### 1. Backend API Setup
```bash
cd backend
python -m venv venv
source venv/bin/activate  # On Windows: venv\Scripts\activate
pip install -r requirements.txt
python app.py
```

### 2. Frontend Next.js Setup
```bash
cd frontend
npm install
npm run dev
```

### 3. Asynchronous Worker Setup (Celery)
```bash
celery -A backend.app.celery worker --loglevel=info
```
