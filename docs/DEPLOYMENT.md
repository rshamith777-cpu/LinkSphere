# LinkSphere Production Deployment Guide

This guide details instructions to deploy, configure, and optimize LinkSphere inside production cloud infrastructure.

---

## 1. Automated Docker Compose Deployment

The recommended pattern is hosting services inside clustered Docker containers:

### A. Environment setup
Copy `.env.example` to create your active production environment variables:
```bash
cp backend/.env.example backend/.env
```

### B. Launch commands
Build and start the multi-container stack in detached mode:
```bash
docker-compose up -d --build
```
This launches:
- **Client Console**: `http://localhost:3000`
- **Core API Gateway**: `http://localhost:5000`
- **MongoDB cluster** & **Redis cache**

---

## 2. MongoDB Indexing & Optimization

For high-volume operations, ensure database collections are indexed:

### A. Indexing link aliases (Unique index)
```js
db.links.createIndex({ "alias": 1 }, { unique: true })
```

### B. Indexing analytics timestamps (Fast range queries)
```js
db.analytics.createIndex({ "alias": 1, "timestamp": -1 })
```

### C. Indexing API key credentials (Authentication hash check)
```js
db.api_keys.createIndex({ "key_hash": 1 })
```

---

## 3. Production Hardening Checklist

1. **Change credentials**: Update the default MongoDB username/password and secrets in your production `.env`.
2. **Setup SSL certificates**: Use Nginx with Let's Encrypt to enforce HTTPS on all gateways.
3. **Configure CORS limits**: Avoid wildcard (`*`) origins in production backend configurations; specify your exact frontend URL.
4. **Monitor logs**: Implement ELK or Grafana Loki to monitor audit log streams from containers.
