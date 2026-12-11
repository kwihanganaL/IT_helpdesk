
# Use Node.js base image
FROM node:22-alpine

# Set working directory
WORKDIR /app

# Copy package files
COPY package*.json ./

# Install application dependencies
RUN npm install --omit=dev

# Copy project files
COPY . .

# Expose application port
EXPOSE 3000

# Start Node.js application
CMD ["npm", "start"]
