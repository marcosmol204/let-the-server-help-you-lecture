# Use Node.js base image
FROM node:20.19.1-alpine AS build

# Set working directory
WORKDIR /app

# Copy all project files (except those in .dockerignore)
COPY . .

RUN npm install

# Expose backend port
EXPOSE 3003

# Set NODE_ENV to production
ENV NODE_ENV=production

# Start backend server
CMD ["node", "server/server.js"]
