FROM node:26-alpine AS build

WORKDIR /app

COPY package.json package-lock.json .npmrc ./
COPY packages/core-dynamic-quizz/package.json packages/core-dynamic-quizz/package.json
COPY packages/office-dynamic-quizz/package.json packages/office-dynamic-quizz/package.json

RUN npm ci -w office-dynamic-quizz --include-workspace-root

COPY packages/office-dynamic-quizz packages/office-dynamic-quizz

ARG NEXT_PUBLIC_SERVER_URL=http://127.0.0.1:5001
ENV NEXT_PUBLIC_SERVER_URL=$NEXT_PUBLIC_SERVER_URL
ENV NEXT_TELEMETRY_DISABLED=1

RUN npm run build -w office-dynamic-quizz

FROM node:26-alpine AS runner

WORKDIR /app

ENV NODE_ENV=production
ENV NEXT_TELEMETRY_DISABLED=1
ENV PORT=3000
ENV HOSTNAME=0.0.0.0

COPY --from=build /app/packages/office-dynamic-quizz/public ./packages/office-dynamic-quizz/public
COPY --from=build /app/packages/office-dynamic-quizz/.next/standalone ./
COPY --from=build /app/packages/office-dynamic-quizz/.next/static ./packages/office-dynamic-quizz/.next/static

EXPOSE 3000

CMD ["node", "packages/office-dynamic-quizz/server.js"]
