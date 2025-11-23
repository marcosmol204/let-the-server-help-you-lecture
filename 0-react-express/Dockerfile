# Use Node.js base image
FROM node:20.19.1-alpine AS build

# Set working directory
WORKDIR /app

# Copy backend and frontend code
COPY server ./server
COPY client ./client

# Build frontend
WORKDIR /app/client
RUN npm install && npm run build

# Prepare backend
WORKDIR /app/server
RUN npm install

# Copy frontend build to backend (assuming backend serves static files from ../frontend/dist)
RUN mkdir -p ./public && cp -r ../client/dist/* ./public/

# Expose backend port
EXPOSE 3000

# Set NODE_ENV to production
ENV NODE_ENV=production

# Start backend server
CMD ["node", "server.js"]
