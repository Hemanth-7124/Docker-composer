# ==============================
# Stage 0: Base image
# ==============================
FROM node:20-alpine AS base

# Install pnpm globally
RUN npm install -g pnpm

# Install curl (for healthcheck) and bash
RUN apk add --no-cache curl bash

WORKDIR /app

# ==============================
# Stage 1: Dependencies
# ==============================
FROM base AS dependencies

WORKDIR /app

# Copy package files
COPY package.json pnpm-lock.yaml* ./

# Install all dependencies
RUN pnpm install --frozen-lockfile

# ==============================
# Stage 2: Build
# ==============================
FROM base AS build

WORKDIR /app

# Copy dependencies from previous stage
COPY --from=dependencies /app/node_modules ./node_modules

# Copy source code
COPY . .

# Build the application
RUN pnpm run build

# ==============================
# Stage 3: Production
# ==============================
FROM base AS production

WORKDIR /app

# Set environment
ENV NODE_ENV=production

# Copy built output from build stage
COPY --from=build /app/.output ./.output

# Expose port
EXPOSE 3000

# Healthcheck using curl
HEALTHCHECK --interval=30s --timeout=10s --start-period=40s --retries=3 \
  CMD curl -f http://localhost:3000 || exit 1

# Start the Nuxt app
CMD ["node", ".output/server/index.mjs"]
