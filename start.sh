#!/bin/sh

# Push Prisma schema to the database (creates tables if they don't exist)
npx prisma db push --skip-generate

# Start the Next.js server
HOSTNAME="0.0.0.0" node server.js
