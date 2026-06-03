# Stage 1: Build the Astro application
FROM node:22-alpine AS builder
WORKDIR /app

# Install dependencies cleanly
COPY package*.json ./
RUN npm ci

# Copy sources and build static assets
COPY . .
RUN npm run build

# Stage 2: Serve static files using Nginx Alpine
FROM nginx:stable-alpine
COPY nginx.conf /etc/nginx/conf.d/default.conf
COPY --from=builder /app/dist /usr/share/nginx/html

EXPOSE 80
CMD ["nginx", "-g", "daemon off;"]
