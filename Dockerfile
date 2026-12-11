ARG SOURCE_DATE_EPOCH=0

# ── Stage 1: Build ──
FROM docker.io/library/node:24.22.3-alpine3.24@sha256:116b800c3754b440ee0aa3ed2f20f5bf3d99a554bfd9adeea09ea8017f6e85f5 AS builder

WORKDIR /app

RUN npm install --global npm@12.2.3

COPY package.json package-lock.json ./
RUN npm ci

COPY index.html env.d.ts tsconfig.json tsconfig.node.json vite.config.ts ./
COPY src ./src
COPY public ./public
COPY scripts ./scripts

RUN npm run build

# ── Stage 2: Production Nginx Runtime ──
FROM docker.io/library/nginx:1.31.11-alpine3.24-slim@sha256:4914b6d4001f5e5b0543ff428395c5ed68f636cd0316559d5f510bc2ec07f8ca

# Patch the runtime OS packages too: updating nginx alone retains the affected
# BusyBox/OpenSSL packages in this pinned upstream base.
RUN apk add --no-cache \
    busybox=1.37.0-r32 \
    busybox-binsh=1.37.0-r32 \
    ssl_client=1.37.0-r32 \
    libcrypto3=3.5.10-r0 \
    libssl3=3.5.10-r0 && \
    : > /var/log/apk.log

COPY --from=builder /app/dist /usr/share/nginx/html
COPY nginx.conf /etc/nginx/templates/default.conf.template
COPY deploy/nginx.conf /etc/nginx/frontend-routes.conf

CMD ["nginx", "-g", "daemon off;"]
