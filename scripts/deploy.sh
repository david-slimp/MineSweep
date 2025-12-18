#!/bin/bash
set -e  # Exit on error

# Load environment variables
if [ -f .env ]; then
    export $(grep -v '^#' .env | xargs)
else
    echo "Error: .env file not found. Please create it from .env.example"
    exit 1
fi

# Build the production version (skip type checking)
echo "🔨 Building production version (skipping type checks)..."
# FIXME: we are skipping TypeScript checks for now so we can get the build out asap while still in early production and some of these TS errors are non-breaking.  These WILL need to get fixed at some point, and we will want to do the full checks normally
NODE_OPTIONS=--max-old-space-size=4096 npx vite build

# Deploy using rsync
echo "🚀 Deploying files to production server..."
rsync -avz --progress --delete dist/ ${DEPLOY_USER}@${DEPLOY_SERVER}:${DEPLOY_PATH}

echo "✅ Deployment complete!"
echo "🌐 Visit: https://rock808.com/games/MineSweep/"
