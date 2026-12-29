#!/usr/bin/env bash
# Creates the Cloud Build trigger that auto-builds + deploys cms-platform on
# every push to master. Run this once per environment.
#
# Prereqs (one-time, in the wigoh-481303 GCP project):
#   1. Connect the wigoh-tech/wigoh_ms GitHub repo to Cloud Build:
#        https://console.cloud.google.com/cloud-build/triggers/connect
#   2. Create the Artifact Registry repo named "comfort-keepers":
#        gcloud artifacts repositories create comfort-keepers \
#          --location=us-central1 --repository-format=docker \
#          --project=wigoh-481303
#   3. Create the runtime service account and grant Cloud Run Admin:
#        gcloud iam service-accounts create cloudrun-runtime \
#          --project=wigoh-481303
#        gcloud projects add-iam-policy-binding wigoh-481303 \
#          --member=serviceAccount:cloudrun-runtime@wigoh-481303.iam.gserviceaccount.com \
#          --role=roles/run.admin
#   4. Grant Cloud Build's service account permission to deploy + act-as the
#      runtime SA:
#        gcloud projects add-iam-policy-binding wigoh-481303 \
#          --member=serviceAccount:$(gcloud projects describe wigoh-481303 \
#            --format='value(projectNumber)')@cloudbuild.gserviceaccount.com \
#          --role=roles/run.admin
#        gcloud iam service-accounts add-iam-policy-binding \
#          cloudrun-runtime@wigoh-481303.iam.gserviceaccount.com \
#          --member=serviceAccount:$(gcloud projects describe wigoh-481303 \
#            --format='value(projectNumber)')@cloudbuild.gserviceaccount.com \
#          --role=roles/iam.serviceAccountUser \
#          --project=wigoh-481303
#
# Then run this script:
#   bash comfort-keepers/cms-platform/scripts/create-trigger.sh

set -euo pipefail

PROJECT_ID="${PROJECT_ID:-wigoh-481303}"
REPO_OWNER="${REPO_OWNER:-wigoh-tech}"
REPO_NAME="${REPO_NAME:-wigoh_ms}"
TRIGGER_NAME="${TRIGGER_NAME:-cms-platform-master}"
BRANCH_PATTERN="${BRANCH_PATTERN:-^master$}"
BUILD_CONFIG="comfort-keepers/cms-platform/cloudbuild.yaml"

echo "Creating Cloud Build trigger '$TRIGGER_NAME' in $PROJECT_ID"
echo "  repo: $REPO_OWNER/$REPO_NAME"
echo "  branch pattern: $BRANCH_PATTERN"
echo "  config: $BUILD_CONFIG"
echo

gcloud beta builds triggers create github \
  --project="$PROJECT_ID" \
  --name="$TRIGGER_NAME" \
  --description="Auto build + deploy cms-platform on master push (preflight-gated)" \
  --repo-owner="$REPO_OWNER" \
  --repo-name="$REPO_NAME" \
  --branch-pattern="$BRANCH_PATTERN" \
  --included-files="comfort-keepers/cms-platform/**,comfort-keepers/cms-platform-wp/**" \
  --build-config="$BUILD_CONFIG"

echo
echo "Trigger created. Test with:"
echo "  gcloud builds triggers run $TRIGGER_NAME --branch=master --project=$PROJECT_ID"
