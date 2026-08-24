# ==============================================================================
# Terraform Configuration: RoleCraft AI GCP Infrastructure (Phase 1)
# ==============================================================================

terraform {
  required_version = ">= 1.3.0"
  required_providers {
    google = {
      source  = "hashicorp/google"
      version = "~> 5.0"
    }
  }
}

variable "project_id" {
  description = "The Google Cloud Project ID"
  type        = string
  default     = "rolecraft-ai-portal"
}

variable "region" {
  description = "The primary Google Cloud region"
  type        = string
  default     = "us-central1"
}

provider "google" {
  project = var.project_id
  region  = var.region
}

# 1. Enable Required GCP APIs
resource "google_project_service" "apis" {
  for_each = toset([
    "aiplatform.googleapis.com",       # Vertex AI (Gemini)
    "firestore.googleapis.com",        # Cloud Firestore
    "run.googleapis.com",              # Cloud Run
    "cloudbuild.googleapis.com",       # Cloud Build
    "identitytoolkit.googleapis.com",  # Firebase Auth
    "iam.googleapis.com"               # IAM
  ])

  service            = each.key
  disable_on_destroy = false
}

# 2. Cloud Firestore Database (Native Mode)
resource "google_firestore_database" "database" {
  project     = var.project_id
  name        = "(default)"
  location_id = var.region
  type        = "FIRESTORE_NATIVE"

  depends_on = [google_project_service.apis["firestore.googleapis.com"]]
}

# 3. Service Account for Backend Scrapers & Vertex AI
resource "google_service_account" "backend_sa" {
  account_id   = "rolecraft-backend-sa"
  display_name = "RoleCraft AI Backend Service Account"
}

# 4. IAM Role Bindings
resource "google_project_iam_member" "vertex_ai_user" {
  project = var.project_id
  role    = "roles/aiplatform.user"
  member  = "serviceAccount:${google_service_account.backend_sa.email}"
}

resource "google_project_iam_member" "firestore_user" {
  project = var.project_id
  role    = "roles/datastore.user"
  member  = "serviceAccount:${google_service_account.backend_sa.email}"
}

output "project_id" {
  value = var.project_id
}

output "firestore_database_name" {
  value = google_firestore_database.database.name
}

output "service_account_email" {
  value = google_service_account.backend_sa.email
}
