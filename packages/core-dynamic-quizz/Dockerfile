FROM node:26-alpine AS build

WORKDIR /app

RUN apk add --no-cache python3 make g++

COPY package.json package-lock.json .npmrc ./
COPY packages/core-dynamic-quizz/package.json packages/core-dynamic-quizz/package.json
COPY packages/office-dynamic-quizz/package.json packages/office-dynamic-quizz/package.json

RUN npm ci -w core-dynamic-quizz --include-workspace-root \
  && npm install-scripts approve bcrypt \
  && npm rebuild bcrypt

COPY packages/core-dynamic-quizz packages/core-dynamic-quizz

RUN npm run build -w core-dynamic-quizz \
  && npm prune -w core-dynamic-quizz --omit=dev

FROM node:26-alpine AS runner

WORKDIR /app

ENV NODE_ENV=production

COPY --from=build /app/package.json /app/.npmrc ./
COPY --from=build /app/node_modules ./node_modules
COPY --from=build /app/packages/core-dynamic-quizz/package.json ./packages/core-dynamic-quizz/package.json
COPY --from=build /app/packages/core-dynamic-quizz/dist ./packages/core-dynamic-quizz/dist

WORKDIR /app/packages/core-dynamic-quizz

EXPOSE 5000

CMD ["node", "dist/main"]
