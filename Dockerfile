FROM node:20-alpine AS build

WORKDIR /app

# Install dependencies
COPY package*.json ./
RUN npm ci

# Copy source and build
COPY . .
RUN npm run build

FROM node:20-alpine AS runtime

WORKDIR /app

# Install a tiny static server that supports SPA fallback
RUN npm install -g serve

# Copy built assets only
COPY --from=build /app/dist ./dist

ENV NODE_ENV=production
# Render provides PORT; default to 8080 for local runs
ENV PORT=8080

EXPOSE 8080

# Bind to Render's PORT
CMD ["sh", "-c", "serve -s dist -l ${PORT:-8080}"]
