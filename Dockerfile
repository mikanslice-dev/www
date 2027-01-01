# --- Stage 1: Base ---
FROM node:26-slim AS base
RUN npm install -g corepack && corepack enable

# --- Stage 2: Prune ---
FROM base AS pruner
WORKDIR /app
RUN npm install -g turbo
COPY . .
RUN turbo prune web --docker

# --- Stage 3: Build ---
FROM base AS builder
WORKDIR /app

COPY --from=pruner /app/out/json/ .
RUN pnpm install --frozen-lockfile

COPY --from=pruner /app/out/full/ .
RUN pnpm turbo build --filter=web

# --- Stage 4: Runner (distroless) ---
FROM gcr.io/distroless/nodejs26-debian13:nonroot AS runner
WORKDIR /app

ENV NODE_ENV=production
ENV HOSTNAME="0.0.0.0"
ENV PORT=3000

# COPY --from=builder --chown=nonroot:nonroot /app/apps/web/public ./apps/web/public
COPY --from=builder --chown=nonroot:nonroot /app/apps/web/.next/standalone ./
COPY --from=builder --chown=nonroot:nonroot /app/apps/web/.next/static ./apps/web/.next/static

COPY --chown=nonroot:nonroot LICENSE ./LICENSE
LABEL org.opencontainers.image.licenses="MIT"

EXPOSE 3000

CMD ["apps/web/server.js"]