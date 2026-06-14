# Base image
FROM node:18-alpine

# Set working directory
WORKDIR /app

# Copy lock files and install dependencies
COPY package.json package-lock.json* ./
RUN npm install

# Copy source files
COPY . .

# Build Next.js application
RUN npm run build

# Expose Next console port
EXPOSE 3000

# Start server
CMD ["npm", "start"]
