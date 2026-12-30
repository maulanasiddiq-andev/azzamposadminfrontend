# ---- 1. build the Angular app ----
FROM node:24-alpine AS build
WORKDIR /app

COPY package.json package-lock.json ./
RUN npm ci

COPY . .
RUN npm run build -- --configuration production

# ---- 2. serve it with nginx ----
FROM nginx:stable-alpine

COPY nginx.conf /etc/nginx/conf.d/default.conf
COPY --from=build /app/dist/azzamposadminfe/browser /usr/share/nginx/html

# Cloud Run sends traffic to 8080 by default
EXPOSE 8080

CMD ["nginx", "-g", "daemon off;"]