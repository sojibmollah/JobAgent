#!/bin/bash
# ==============================================================================
# Phase 1: GCP & Firebase Setup Script (Bash)
# RoleCraft AI - Job Portal & AI CV Tailoring Platform
# ==============================================================================

set -e

PROJECT_ID=${1:-"rolecraft-ai-$RANDOM"}
REGION=${2:-"us-central1"}
BILLING_ACCOUNT_ID=${3:-""}

echo -e "\n\033[1;36m🚀 Initializing GCP & Firebase Setup for RoleCraft AI...\033[0m"
echo -e "--------------------------------------------------------"
echo -e "Project ID : \033[1;33m$PROJECT_ID\033[0m"
echo -e "Region     : \033[1;33m$REGION\033[0m"

# 1. Verify gcloud is installed
if ! command -v gcloud &> /dev/null; then
    echo -e "\033[1;31m❌ Error: Google Cloud SDK (gcloud) is not installed.\033[0m"
    echo "Please install gcloud from: https://cloud.google.com/sdk/docs/install"
    exit 1
fi

# 2. Configure GCP Project
echo -e "\n\033[1;32m📦 Step 1: Configuring GCP Project...\033[0m"
if ! gcloud projects describe "$PROJECT_ID" &> /dev/null; then
    echo "Creating new project: $PROJECT_ID..."
    gcloud projects create "$PROJECT_ID" --name="RoleCraft AI Portal"
else
    echo "Using existing project: $PROJECT_ID"
fi

gcloud config set project "$PROJECT_ID"

# 3. Link Billing Account if provided
if [ -n "$BILLING_ACCOUNT_ID" ]; then
    echo -e "\n\033[1;32m💳 Linking Billing Account ($BILLING_ACCOUNT_ID)...\033[0m"
    gcloud beta billing projects link "$PROJECT_ID" --billing-account="$BILLING_ACCOUNT_ID"
fi

# 4. Enable Required APIs
echo -e "\n\033[1;32m🔌 Step 2: Enabling Required GCP APIs...\033[0m"
APIS=(
    "aiplatform.googleapis.com"
    "firestore.googleapis.com"
    "run.googleapis.com"
    "cloudbuild.googleapis.com"
    "identitytoolkit.googleapis.com"
    "iam.googleapis.com"
)

for api in "${APIS[@]}"; do
    echo "  -> Enabling $api..."
    gcloud services enable "$api" --project="$PROJECT_ID"
done
echo -e "\033[1;32m✅ All required GCP APIs successfully enabled!\033[0m"

# 5. Initialize Cloud Firestore
echo -e "\n\033[1;32m🗄️ Step 3: Initializing Cloud Firestore Database (Native Mode)...\033[0m"
gcloud firestore databases create --location="$REGION" --type=firestore-native --project="$PROJECT_ID" 2>/dev/null || echo "Firestore database already active."

# 6. Setup Firebase
echo -e "\n\033[1;32m🔥 Step 4: Adding Firebase Services to GCP Project...\033[0m"
if command -v firebase &> /dev/null; then
    firebase projects:addfirebase "$PROJECT_ID"
    echo -e "\033[1;32m✅ Firebase successfully linked to GCP Project $PROJECT_ID!\033[0m"
else
    echo -e "\033[1;33mℹ️ Note: Firebase CLI not installed. You can link it in Firebase Console at:\033[0m"
    echo -e "👉 https://console.firebase.google.com/ -> 'Add project' -> Select '$PROJECT_ID'"
fi

# 7. Create Service Account
echo -e "\n\033[1;32m🔑 Step 5: Creating Backend Service Account...\033[0m"
SA_NAME="rolecraft-backend-sa"
SA_EMAIL="$SA_NAME@$PROJECT_ID.iam.gserviceaccount.com"

gcloud iam service-accounts create "$SA_NAME" --display-name="RoleCraft AI Backend Service Account" --project="$PROJECT_ID" 2>/dev/null || true

gcloud projects add-iam-policy-binding "$PROJECT_ID" --member="serviceAccount:$SA_EMAIL" --role="roles/aiplatform.user" --quiet
gcloud projects add-iam-policy-binding "$PROJECT_ID" --member="serviceAccount:$SA_EMAIL" --role="roles/datastore.user" --quiet
gcloud projects add-iam-policy-binding "$PROJECT_ID" --member="serviceAccount:$SA_EMAIL" --role="roles/run.invoker" --quiet

echo -e "\033[1;32m✅ Service Account configured with Vertex AI & Firestore access: $SA_EMAIL\033[0m"

echo -e "\n\033[1;36m========================================================\033[0m"
echo -e "\033[1;32m🎉 PHASE 1 SETUP COMPLETE!\033[0m"
echo -e "\033[1;36m========================================================\033[0m"
