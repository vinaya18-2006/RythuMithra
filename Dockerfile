FROM node:22-alpine

WORKDIR /app

# Install dependencies first for optimal Docker layer caching
COPY package.json package-lock.json* ./
RUN npm install

# Copy application source files
COPY . .

# Build production frontend assets
RUN npm run build

# Bind to 0.0.0.0:3000 without requiring any external API keys
ENV NODE_ENV=production
ENV PORT=3000
ENV HOST=0.0.0.0

EXPOSE 3000

CMD ["./node_modules/.bin/tsx", "server.ts"]
