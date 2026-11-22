FROM node:22-alpine AS builder

ENV NEXT_TELEMETRY_DISABLED=1
ENV NODE_ENV=production

WORKDIR /app

COPY . . 

RUN yarn install --frozen-lockfile --production=false

RUN DATABASE_URL="postgresql://build:build@localhost:5432/build" yarn build
 
FROM node:22-alpine AS production

WORKDIR /app 

# Ensure the user exists before using `--chown` and `USER`.
RUN addgroup -S nextjs && adduser -S nextjs -G nextjs

COPY package.json yarn.lock ./
COPY --from=builder /app/node_modules ./node_modules
COPY --from=builder /app/public ./public
COPY --from=builder --chown=nextjs:nextjs /app/prisma ./prisma
COPY --from=builder --chown=nextjs:nextjs /app/prisma.config.ts ./prisma.config.ts
COPY --from=builder --chown=nextjs:nextjs /app/scripts ./scripts
COPY --from=builder --chown=nextjs:nextjs /app/src ./src
COPY --from=builder --chown=nextjs:nextjs /app/tsconfig.json ./tsconfig.json
COPY --from=builder --chown=nextjs:nextjs /app/next-env.d.ts ./next-env.d.ts
COPY --from=builder --chown=nextjs:nextjs /app/.next/standalone ./
COPY --from=builder --chown=nextjs:nextjs /app/.next/static ./.next/static

#RUN yarn install --frozen-lockfile --non-interactive

USER nextjs

EXPOSE 3000

# CMD ["node", "server.js"]
CMD ["sh", "-c", "npx prisma migrate deploy && node server.js"]
