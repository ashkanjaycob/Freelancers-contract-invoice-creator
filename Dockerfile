FROM node:22-slim

# Install chromium dependencies and fonts for Puppeteer PDF generation
RUN apt-get update && apt-get install -y \
    chromium \
    fonts-freefont-ttf \
    --no-install-recommends \
    && rm -rf /var/lib/apt/lists/*

# Set Puppeteer environment variables to use installed chromium
ENV PUPPETEER_SKIP_CHROMIUM_DOWNLOAD=true \
    PUPPETEER_EXECUTABLE_PATH=/usr/bin/chromium \
    NODE_ENV=production

WORKDIR /app

# Copy root package files
COPY package*.json ./
COPY apps/backend/package*.json ./apps/backend/
COPY packages/types/package*.json ./packages/types/

# Install monorepo dependencies
RUN npm install

# Copy all source files
COPY . .

EXPOSE 3000

# Start Express API & Telegram Bot from apps/backend
CMD ["node", "apps/backend/server.js"]
