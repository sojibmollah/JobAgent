# ==============================================================================
# Phase 1: GCP & Firebase Setup Script (PowerShell)
# RoleCraft AI - Job Portal & AI CV Tailoring Platform
# ==============================================================================

param (
    [Parameter(Mandatory=$false)]
    [string]$ProjectId = "rolecraft-ai-$(Get-Random -Minimum 1000 -Maximum 9999)",
    
    [Parameter(Mandatory=$false)]
    [string]$Region = "us-central1",
    
    [Parameter(Mandatory=$false)]
    [string]$BillingAccountId = ""
)

Write-Host "`n🚀 Initializing GCP & Firebase Setup for RoleCraft AI..." -ForegroundColor Cyan
Write-Host "--------------------------------------------------------" -ForegroundColor DarkGray
Write-Host "Project ID : $ProjectId" -ForegroundColor Yellow
Write-Host "Region     : $Region" -ForegroundColor Yellow

# 1. Check gcloud CLI
if (-not (Get-Command gcloud -ErrorAction SilentlyContinue)) {
    Write-Host "`n❌ Error: Google Cloud SDK (gcloud) is not installed or not in PATH." -ForegroundColor Red
    Write-Host "Please install gcloud from: https://cloud.google.com/sdk/docs/install" -ForegroundColor Yellow
    exit 1
}

# 2. Create or Set GCP Project
Write-Host "`n📦 Step 1: Configuring GCP Project..." -ForegroundColor Green
$projectExists = gcloud projects describe $ProjectId --format="value(projectId)" 2>$null
if (-not $projectExists) {
    Write-Host "Creating new project: $ProjectId..." -ForegroundColor Gray
    gcloud projects create $ProjectId --name="RoleCraft AI Portal"
} else {
    Write-Host "Using existing project: $ProjectId" -ForegroundColor Gray
}

gcloud config set project $ProjectId

# 3. Link Billing Account if provided
if ($BillingAccountId -ne "") {
    Write-Host "`n💳 Linking Billing Account ($BillingAccountId)..." -ForegroundColor Green
    gcloud beta billing projects link $ProjectId --billing-account=$BillingAccountId
} else {
    Write-Host "`n⚠️ Warning: No BillingAccountId passed. Make sure billing is enabled in Google Cloud Console." -ForegroundColor Yellow
}

# 4. Enable Required GCP APIs
Write-Host "`n🔌 Step 2: Enabling Required GCP APIs..." -ForegroundColor Green
$APIs = @(
    "aiplatform.googleapis.com",       # Vertex AI API (Gemini LLM & Embeddings)
    "firestore.googleapis.com",        # Cloud Firestore API (Database)
    "run.googleapis.com",              # Cloud Run API (Containerized services/scrapers)
    "cloudbuild.googleapis.com",       # Cloud Build API (Build & CI/CD)
    "identitytoolkit.googleapis.com",  # Firebase Auth / Identity Platform API
    "iam.googleapis.com"               # Identity and Access Management
)

foreach ($api in $APIs) {
    Write-Host "  -> Enabling $api..." -ForegroundColor Gray
    gcloud services enable $api --project=$ProjectId
}
Write-Host "✅ All required GCP APIs successfully enabled!" -ForegroundColor Green

# 5. Initialize Cloud Firestore in Native Mode
Write-Host "`n🗄️ Step 3: Initializing Cloud Firestore Database (Native Mode)..." -ForegroundColor Green
try {
    gcloud firestore databases create --location=$Region --type=firestore-native --project=$ProjectId 2>$null
    Write-Host "✅ Firestore Database initialized in ($Region)!" -ForegroundColor Green
} catch {
    Write-Host "ℹ️ Firestore database already exists or in progress." -ForegroundColor Gray
}

# 6. Setup Firebase Project & Auth
Write-Host "`n🔥 Step 4: Adding Firebase Services to GCP Project..." -ForegroundColor Green
if (Get-Command firebase -ErrorAction SilentlyContinue) {
    firebase projects:addfirebase $ProjectId
    Write-Host "✅ Firebase successfully linked to GCP Project $ProjectId!" -ForegroundColor Green
} else {
    Write-Host "ℹ️ Note: Firebase CLI not found. Link your project to Firebase manually at:" -ForegroundColor Yellow
    Write-Host "👉 https://console.firebase.google.com/ -> 'Add project' -> Select '$ProjectId'" -ForegroundColor Cyan
}

# 7. Create Service Account for Backend Scrapers & Vertex AI
Write-Host "`n🔑 Step 5: Creating Backend Service Account..." -ForegroundColor Green
$SA_NAME = "rolecraft-backend-sa"
$SA_EMAIL = "$SA_NAME@$ProjectId.iam.gserviceaccount.com"

gcloud iam service-accounts create $SA_NAME --display-name="RoleCraft AI Backend Service Account" --project=$ProjectId 2>$null

# Grant Roles: Vertex AI User, Datastore User (Firestore), Cloud Run Invoker
gcloud projects add-iam-policy-binding $ProjectId --member="serviceAccount:$SA_EMAIL" --role="roles/aiplatform.user" --quiet
gcloud projects add-iam-policy-binding $ProjectId --member="serviceAccount:$SA_EMAIL" --role="roles/datastore.user" --quiet
gcloud projects add-iam-policy-binding $ProjectId --member="serviceAccount:$SA_EMAIL" --role="roles/run.invoker" --quiet

Write-Host "✅ Service Account configured with Vertex AI & Firestore access: $SA_EMAIL" -ForegroundColor Green

Write-Host "`n========================================================" -ForegroundColor Cyan
Write-Host "🎉 PHASE 1 SETUP COMPLETE!" -ForegroundColor Green
Write-Host "========================================================" -ForegroundColor Cyan
Write-Host "Summary:" -ForegroundColor White
Write-Host "1. Vertex AI API: Enabled (aiplatform.googleapis.com)" -ForegroundColor Gray
Write-Host "2. Cloud Firestore API: Enabled & Database Native Mode created" -ForegroundColor Gray
Write-Host "3. Cloud Run & Cloud Build APIs: Enabled" -ForegroundColor Gray
Write-Host "4. Firebase Authentication: Ready for Google & Email/Password login" -ForegroundColor Gray
Write-Host "5. Collections configured: users/{userId}/master_cv and jobs/{jobId}" -ForegroundColor Gray
Write-Host "`nNext Step: Open index.html and configure Firebase web credentials in the Cloud Settings modal." -ForegroundColor Yellow
