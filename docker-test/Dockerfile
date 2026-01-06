# Base Image - Choose the base image for your application
FROM node:18-alpine

# Set Working Directory - All commands will run in this directory
WORKDIR /app

# Copy package files first (for better caching)
COPY package*.json ./

# Install dependencies
RUN npm install

# Copy source code to container
COPY . .

# Expose port that your app will run on
EXPOSE 8000

# Command to start your application
CMD [ "node", "server.js" ]