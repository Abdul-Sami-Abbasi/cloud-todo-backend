# Use official Node.js runtime
FROM node:18

# Set working directory inside container
WORKDIR /usr/src/app

# Copy package.json and install dependencies first
COPY package*.json ./
RUN npm install --production

# Copy the rest of the backend code
COPY . .

# Expose port
EXPOSE 5000

# Start the app
CMD ["node", "src/index.js"]
