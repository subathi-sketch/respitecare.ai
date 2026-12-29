# Matches the existing comfort-keepers/* Dockerfile convention
# (node:20-slim, two-stage build, `npm start` on PORT from Cloud Run).

FROM node:20-slim AS builder
WORKDIR /app

COPY package.json package-lock.json ./
RUN npm ci

COPY . .
RUN npm run build

FROM node:20-slim AS runner
WORKDIR /app
ENV NODE_ENV=production
ENV NEXT_TELEMETRY_DISABLED=1

COPY --from=builder /app/node_modules ./node_modules
COPY --from=builder /app/.next ./.next
COPY --from=builder /app/public ./public
COPY --from=builder /app/package.json ./package.json
COPY --from=builder /app/next.config.mjs ./next.config.mjs

# Cloud Run sets PORT (default 8080) and Next.js respects it.
EXPOSE 8080
CMD ["npm", "start"]
