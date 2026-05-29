#!/usr/bin/env bash
set -euo pipefail

BUCKET="${1:-}"
PROD="${2:-}"

if [ -z "$BUCKET" ]; then
  echo "Usage: ./deploy.sh <bucket-name> [-p]"
  echo "  -p    Production deploy (aggressive cache headers)"
  exit 1
fi

if ! command -v aws &>/dev/null; then
  echo "AWS CLI not found. Install it from https://aws.amazon.com/cli/"
  exit 1
fi

echo "Building project..."
npm run build

if [ "$PROD" = "-p" ]; then
  echo "Deploying to s3://$BUCKET (production)..."
  aws s3 sync ./dist "s3://$BUCKET" --delete \
    --cache-control "public, max-age=31536000, immutable" \
    --exclude "*.html"
  aws s3 sync ./dist "s3://$BUCKET" --delete \
    --cache-control "public, max-age=0, must-revalidate" \
    --include "*.html"
else
  echo "Deploying to s3://$BUCKET..."
  aws s3 sync ./dist "s3://$BUCKET" --delete
fi

echo "Deploy complete!"
