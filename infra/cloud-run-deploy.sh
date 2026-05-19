#!/usr/bin/env bash
# Deploy the FastAPI RAG backend to GCP Cloud Run.
# Run from the repo root: ./infra/cloud-run-deploy.sh
#
# Prerequisites:
#   gcloud auth login && gcloud config set project <PROJECT_ID>
#   Cloud SQL instance already provisioned and schema applied (data/schema.sql)
#   Secrets set in GCP Secret Manager or passed via --set-env-vars

set -euo pipefail

PROJECT_ID="${GCP_PROJECT_ID:?Set GCP_PROJECT_ID}"
REGION="${GCP_REGION:-us-central1}"
SERVICE_NAME="andrewshaber-rag"
IMAGE="gcr.io/${PROJECT_ID}/${SERVICE_NAME}"

echo "▶ Building and pushing image..."
gcloud builds submit backend/ \
  --tag "${IMAGE}" \
  --project "${PROJECT_ID}"

echo "▶ Deploying to Cloud Run..."
gcloud run deploy "${SERVICE_NAME}" \
  --image "${IMAGE}" \
  --region "${REGION}" \
  --platform managed \
  --allow-unauthenticated \
  --port 8000 \
  --memory 512Mi \
  --cpu 1 \
  --min-instances 0 \
  --max-instances 10 \
  --set-env-vars \
    "DATABASE_URL=${DATABASE_URL:?Set DATABASE_URL},\
ANTHROPIC_API_KEY=${ANTHROPIC_API_KEY:?Set ANTHROPIC_API_KEY},\
VOYAGE_API_KEY=${VOYAGE_API_KEY:?Set VOYAGE_API_KEY},\
ALLOWED_ORIGIN=${ALLOWED_ORIGIN:?Set ALLOWED_ORIGIN}" \
  --project "${PROJECT_ID}"

SERVICE_URL=$(gcloud run services describe "${SERVICE_NAME}" \
  --region "${REGION}" \
  --project "${PROJECT_ID}" \
  --format "value(status.url)")

echo ""
echo "✓ Deployed: ${SERVICE_URL}"
echo "  Health check: curl ${SERVICE_URL}/health"
echo ""
echo "Next steps:"
echo "  1. Set NEXT_PUBLIC_BACKEND_URL=${SERVICE_URL} in Vercel dashboard"
echo "  2. Add ${SERVICE_URL} to ALLOWED_ORIGIN if updating CORS"
