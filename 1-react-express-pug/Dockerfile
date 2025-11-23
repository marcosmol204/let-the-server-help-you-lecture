# Use Node.js base image
FROM node:20.19.1-alpine AS build

# Set working directory
WORKDIR /app


# Copy all project files (except those in .dockerignore)
COPY . .

# Prepare backend and build frontend
RUN npm install
RUN npm run build

# Copy frontend build to backend (assuming backend serves static files from ../client/dist)
COPY ./public ./public

# Expose backend port
EXPOSE 3001

# Set NODE_ENV to production
ENV NODE_ENV=production

# Start backend server
CMD ["node", "server/server.js"]
