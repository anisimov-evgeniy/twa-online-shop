FROM bellsoft/liberica-openjdk-alpine:21.0.8 AS main-builder
WORKDIR /app

RUN apk add --no-cache nodejs npm

COPY . .
RUN npm install
RUN npm run openapi:gen
RUN npm run build

# --- Final Stage: Export builds (optional, if you're using multi-stage for copying out)
FROM alpine:3.22.1 AS output
WORKDIR /output
COPY --from=main-builder /app/dist ./

