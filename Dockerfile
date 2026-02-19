FROM node:22-alpine AS base
WORKDIR /app

FROM base AS build-deps
COPY package*.json ./
RUN npm ci

FROM build-deps AS build
COPY tsconfig.json ./
COPY src ./src
RUN npm run build

FROM base AS prod-deps
COPY package*.json ./
RUN npm ci --omit=dev

FROM base AS runtime
ENV NODE_ENV=production
COPY --from=prod-deps /app/node_modules ./node_modules
COPY --from=build /app/dist ./dist
COPY package.json ./
COPY config ./config
EXPOSE 4000
CMD ["node", "dist/web-server"]
