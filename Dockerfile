FROM node:20-alpine
WORKDIR /app
COPY package*.json ./
RUN npm install
COPY . .
EXPOSE 3000
CMD ["node", "index.js"]

# This Dockerfile sets up a Node.js application using the official Node.js 20 Alpine image. It copies the package files, installs dependencies, copies the application code, exposes port 3000, and starts the application with "node index.js".