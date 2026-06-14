# Use official lightweight Python image
FROM python:3.10-slim

# Set environment paths and variables
ENV PYTHONDONTWRITEBYTECODE=1
ENV PYTHONUNBUFFERED=1
WORKDIR /app

# Install system dependencies
RUN apt-get update && apt-get install -y --no-install-recommends \
    build-essential \
    && rm -rf /var/lib/apt/lists/*

# Copy dependencies list and install
COPY requirements.txt .
RUN pip install --no-cache-dir -r requirements.txt

# Copy backend files
COPY . .

# Expose API port
EXPOSE 5000

# Start server using Gunicorn web daemon
CMD ["gunicorn", "--bind", "0.0.0.0:5000", "app:app"]
