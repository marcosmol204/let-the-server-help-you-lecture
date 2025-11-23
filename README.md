# Disclaimer
**This repository is part of the lecture "Let the Server Help You" and is intended for learning purposes only. IT IS NOT PRODUCTION READY.**
# Lecture Fullstack Projects

## Overall
Every folder in this repository is an iteration designed to reduce round-trip time (RTT) between client and server. The projects use React, Express, Pug, and Vite, and demonstrate different approaches to optimizing fullstack applications, including SSR, API integration, and Dockerized deployment.

### Projects Included
- **react-express**: React frontend with Express backend, built and served together.
- **react-express-pug**: React frontend, Express backend, and Pug for server-side rendering.
- **react-express-pug-one-request**: Optimized SSR React+Express+Pug with inlined assets.
- **express-pug**: Classic Express app with Pug templates.

## Description
Each project is organized in its own folder with separate client and server code (where applicable). All projects are containerized with Docker for easy building and running. The structure is designed for learning, experimentation, and demonstration of best practices in fullstack JavaScript development.

## How to Run

### Prerequisites
- [Docker](https://www.docker.com/) installed on your machine
- (Optional) [Node.js](https://nodejs.org/) for local development

### Quick Start (All Projects)
1. Open a terminal in the root of the repository.
2. Make the script executable:
   ```sh
   chmod +x run-all-docker.sh
   ```
3. Run the script:
   ```sh
   ./run-all-docker.sh
   ```
4. Access the apps in your browser:
   - React Express: http://localhost:3000
   - React Express Pug: http://localhost:3001
   - React Express Pug One Request: http://localhost:3002
   - Express Pug: http://localhost:3003

### Manual Run (Single Project)
1. Go to the project folder (e.g., `cd react-express-pug`).
2. Install dependencies:
   ```sh
   npm install
   ```
3. Start the development server:
   ```sh
   npm run dev
   ```
4. Open your browser to the port shown in the terminal ( 5173 for 0-react-express, 3001, 3002, or 3003 depending on the project)

---

Enjoy exploring and learning from these fullstack examples!
