# LinkSphere REST API Specification

This document details the OpenAPI standard endpoints exposed by the LinkSphere API Core.

---

## 🔐 Authentication & Authorization

All endpoints require Bearer JWT token credentials, or developer key header authentication:
- **Header**: `Authorization: Bearer <JWT_ACCESS_TOKEN>`
- **Header (Developer Key)**: `Authorization: Bearer ls_live_xxxxxxxxxxxxxxxx`

---

## 🔗 Redirection Router Blueprint

### 1. Register Shortened Redirect
- **Endpoint**: `POST /api/links/`
- **Auth Required**: Yes
- **Request Body**:
```json
{
  "original_url": "https://github.com/sumith-r/linksphere",
  "alias": "linksphere-repo",
  "expiration": "2026-12-31T23:59:59Z",
  "password": "my_secure_pass",
  "is_temporary": false,
  "campaign": "GitHubReadme"
}
```
- **Response (201 Created)**:
```json
{
  "msg": "Short link created",
  "short_url": "linksphere.app/linksphere-repo",
  "link": {
    "alias": "linksphere-repo",
    "original_url": "https://github.com/sumith-r/linksphere",
    "campaign": "GitHubReadme",
    "is_temporary": false
  }
}
```

### 2. Redirect Alias Lookup
- **Endpoint**: `GET /api/links/<alias>`
- **Auth Required**: No (Optional password query param `?password=xxx`)
- **Response (200 OK)**:
```json
{
  "msg": "Redirect authorized",
  "original_url": "https://github.com/sumith-r/linksphere"
}
```

---

## 📊 Analytics & Journeys Blueprint

### 1. Retrieve Dashboard Metrics
- **Endpoint**: `GET /api/analytics/dashboard`
- **Auth Required**: Yes
- **Response (200 OK)**:
```json
{
  "total_clicks": 24198,
  "unique_visitors": 18432,
  "global_reach_countries": 14,
  "conversion_rate": 84.2,
  "countries": [
    {"code": "IN", "name": "India", "clicks": 14250, "conversions": 10830}
  ]
}
```

### 2. Retrieve Journey Timelines
- **Endpoint**: `GET /api/journeys/`
- **Auth Required**: Yes
- **Response (200 OK)**:
```json
[
  {
    "id": "SESSION #291",
    "ip": "106.51.78.120",
    "location": "Bangalore, India",
    "device": "Mobile (Android)",
    "browser": "Chrome Mobile",
    "events": [
      { "time": "10:03:02 AM", "action": "Clicked redirect URL linksphere.app/linksphere-ai" },
      { "time": "10:05:40 AM", "action": "Triggered UTM Conversion Target: Joined Waitlist" }
    ]
  }
]
```

---

## 🏷️ QR Code Generator Blueprint

### 1. Generate Branded QR Image
- **Endpoint**: `GET /api/qr/generate`
- **Auth Required**: No
- **Query Parameters**:
  - `url`: Redirect URL payload (e.g. `https://linksphere.app/my-link`)
  - `fill_color`: Hex color for QR code dots (e.g. `#00f2fe`)
  - `back_color`: Hex color for backing (e.g. `#ffffff`)
  - `logo`: Embed preset logo options (`none`, `LS`, `link`, `globe`)
- **Response (200 OK)**: Raw PNG image binary bytes.

---

## 🛡️ Developer API Key Blueprint

### 1. Issue Developer Active Token
- **Endpoint**: `POST /api/api-keys/generate`
- **Auth Required**: Yes
- **Response (201 Created)**:
```json
{
  "msg": "Active developer API key created",
  "api_key": "ls_live_3f92b7c1a8d05e49",
  "created_at": "2026-06-15T02:25:07Z"
}
```
