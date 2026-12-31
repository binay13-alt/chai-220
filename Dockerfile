FROM node:22-bookworm-slim
WORKDIR /app
ENV NEXT_TELEMETRY_DISABLED=1
COPY package.json package-lock.json ./
RUN npm ci --no-audit --no-fund
COPY . .
RUN npm run build && mkdir -p data && chown -R node:node data .next
USER node
EXPOSE 3000
CMD ["npx", "next", "start", "-H", "0.0.0.0"]
