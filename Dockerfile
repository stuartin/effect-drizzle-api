# syntax=docker/dockerfile:1

ARG BUN_VERSION=1.4.2

# ---- deps: install workspace dependencies (cached until a manifest or the lockfile changes)
FROM oven/bun:${BUN_VERSION} AS deps
WORKDIR /app
COPY package.json bun.lock ./
COPY apps/spa/package.json apps/spa/
COPY apps/server/package.json apps/server/
COPY packages/config-typescript/package.json packages/config-typescript/
COPY packages/db/package.json packages/db/
COPY packages/domain/package.json packages/domain/
COPY packages/auth/package.json packages/auth/
# --ignore-scripts skips the root `prepare` script (an editor-only TypeScript patch).
RUN bun install --frozen-lockfile --ignore-scripts

# ---- build: bundle the SPA, then the server (which copies the SPA into apps/server/public)
FROM deps AS build
COPY . .
RUN bun run --filter @repo/spa build \
 && bun run --filter @repo/server build

# ---- migrate: one-off job that applies packages/db/drizzle migrations to the SQLite file in /data
FROM build AS migrate
# TEMP: run drizzle-kit on Node (`node:sqlite` driver) until drizzle-orm#6813 is fixed:
# https://github.com/drizzle-team/drizzle-orm/issues/6813
# Under Bun, drizzle-kit picks the `bun` driver first, and it creates Bun's SQL client
# without `safeIntegers`, which drizzle-orm rejects. The oven/bun image's `node` is a Bun
# shim, so copy a real Node binary in. Once fixed, drop this line and use `bun --bun`.
COPY --from=node:24-slim /usr/local/bin/node /usr/local/bin/node
RUN mkdir -p /data && chown bun:bun /data
WORKDIR /app/packages/db
ENV DB_URL=/data/data.db
USER bun
CMD ["bun", "run", "db:migrate"]

# ---- runtime: the bundled server and the built SPA only
FROM oven/bun:${BUN_VERSION}-slim AS runtime
WORKDIR /app
ENV NODE_ENV=production \
    SERVER_HOST=0.0.0.0 \
    SERVER_PORT=9000 \
    DB_URL=/data/data.db
COPY --from=build --chown=bun:bun /app/apps/server/dist ./dist
COPY --from=build --chown=bun:bun /app/apps/server/public ./public
# Created and owned by `bun` so a new named volume inherits writable ownership.
RUN mkdir -p /data && chown bun:bun /data
USER bun
VOLUME /data
EXPOSE 9000
CMD ["bun", "dist/index.js"]
