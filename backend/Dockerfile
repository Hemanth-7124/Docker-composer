# Use Node.js Alpine image for smaller size
FROM node:20-alpine AS base

# Install pnpm
RUN npm install -g pnpm

# Stage 1: Dependencies
FROM base AS dependencies
WORKDIR /app

# Copy package files
COPY package.json pnpm-lock.yaml* ./

# Install dependencies
RUN pnpm install --frozen-lockfile --prod

# Stage 2: Production
FROM base AS production
WORKDIR /app

# Install wget for healthcheck
RUN apk add --no-cache wget

# Copy dependencies
COPY --from=dependencies /app/node_modules ./node_modules

# Copy source code
COPY src ./src
COPY package.json ./

# Set environment to production
ENV NODE_ENV=production

# Expose port
EXPOSE 5000

# Health check
HEALTHCHECK --interval=30s --timeout=10s --start-period=40s --retries=3 \
  CMD wget --quiet --tries=1 --spider http://localhost:5000/health || exit 1

# Start the application
CMD ["node", "src/server.js"]
