# LinkSphere MongoDB Schema Blueprint

This document details the MongoDB collection structures and relationships utilized by the LinkSphere cluster.

---

## 1. Collection: `users`
Represents user credential objects and role hierarchies.
- **Fields**:
```json
{
  "_id": "ObjectId",
  "email": "string (unique)",
  "password": "string (hashed)",
  "name": "string",
  "role": "string (Owner | Admin | Editor | Viewer)",
  "created_at": "ISODate"
}
```

---

## 2. Collection: `links`
Contains the shortened alias configuration and redirection targets.
- **Fields**:
```json
{
  "_id": "ObjectId",
  "alias": "string (unique, indexed)",
  "original_url": "string",
  "user_id": "string (references users._id or 'anonymous')",
  "created_at": "string (YYYY-MM-DD HH:MM:SS)",
  "expire_at": "string (YYYY-MM-DD HH:MM:SS) or null",
  "password": "string (hashed password or null)",
  "is_temporary": "boolean",
  "campaign": "string",
  "clicks": "integer (counter)",
  "status": "string (200 OK | Expired)"
}
```

---

## 3. Collection: `analytics`
Stores individual raw click events parsed from redirected traffic.
- **Fields**:
```json
{
  "_id": "ObjectId",
  "alias": "string (references links.alias)",
  "ip": "string",
  "user_agent": "string",
  "referrer": "string",
  "timestamp": "string (YYYY-MM-DD HH:MM:SS)"
}
```

---

## 4. Collection: `predictions`
Saves coefficients and projection datasets outputted by forecasting regression models.
- **Fields**:
```json
{
  "_id": "ObjectId",
  "timestamp": "ISODate",
  "regression_type": "string (Least Squares | Polynomial)",
  "r_squared": "double",
  "prediction_values": {
    "tomorrow": "integer",
    "next_7_days": "integer"
  }
}
```

---

## 5. Collection: `api_keys`
Lists active developer secrets and access states.
- **Fields**:
```json
{
  "_id": "ObjectId",
  "key_hash": "string (unique, indexed)",
  "user_id": "string (references users._id)",
  "name": "string (e.g. Production server)",
  "created_at": "ISODate",
  "last_used": "ISODate or null"
}
```

---

## 6. Collection: `health_checks`
Tracks active redirect status checks, latency pings, and SSL certification health.
- **Fields**:
```json
{
  "_id": "ObjectId",
  "alias": "string (references links.alias)",
  "ping_speed_ms": "integer",
  "ssl_valid": "boolean",
  "ssl_expire_date": "ISODate or null",
  "http_status_code": "integer",
  "state": "string (Healthy | Warning | Critical)",
  "last_checked": "ISODate"
}
```

---

## 7. Collection: `audit_logs`
Session actions logs for security tracking.
- **Fields**:
```json
{
  "_id": "ObjectId",
  "time": "string (YYYY-MM-DD HH:MM:SS)",
  "type": "string (AUTH | SECURITY | ENGINE | DATABASE | AI)",
  "text": "string",
  "user_id": "string (references users._id)"
}
```
