# Azure offline demo deployment reference

This optional lower-cost reference is kept aside for a future deployment. The current urgent deployment uses the existing **TherapySculpt** resource group in **uaenorth** with managed PostgreSQL and Redis.

## Lowest-cost architecture

- One Azure Container Registry (Basic).
- Four small Azure Container Apps: Patient, Clinician, Admin, and Fastify API.
- 0.25 CPU / 0.5 GiB per app, scale 0–1 replicas.
- No managed PostgreSQL or Redis; the API intentionally reports `OFFLINE_DEMO` and uses the deterministic 100-user dataset.
- Expo web companion served by Patient at `/mobile/`.

This is a synthetic-data evaluation deployment, not a clinical production system. Scaling to zero reduces compute cost but does not eliminate environment, registry, monitoring, storage, or request charges. Cold starts are possible.

## Fresh-start PowerShell outline

Use unique globally valid resource names, not these illustrative names if already taken.

```powershell
$ErrorActionPreference = 'Stop'
$Location = 'uaenorth'
$Group = 'rg-therapysculpt-demo'
$Acr = 'acrx9f2q7demo'
$Environment = 'cae-therapysculpt-demo'

az group create --name $Group --location $Location --tags project=TherapySculpt environment=demo
az acr create --resource-group $Group --name $Acr --location $Location --sku Basic --admin-enabled true
az containerapp env create --name $Environment --resource-group $Group --location $Location --logs-destination azure-monitor --enable-workload-profiles false

$Domain = az containerapp env show --name $Environment --resource-group $Group --query properties.defaultDomain -o tsv
$PatientUrl = "https://ca-patient-demo.$Domain"
$ClinicianUrl = "https://ca-clinician-demo.$Domain"
$AdminUrl = "https://ca-admin-demo.$Domain"
$ApiUrl = "https://ca-api-demo.$Domain"
$PublicArgs = @(
  '--build-arg', "NEXT_PUBLIC_PATIENT_APP_URL=$PatientUrl",
  '--build-arg', "NEXT_PUBLIC_CLINICIAN_APP_URL=$ClinicianUrl",
  '--build-arg', "NEXT_PUBLIC_ADMIN_APP_URL=$AdminUrl",
  '--build-arg', "NEXT_PUBLIC_CORPORATE_URL=$PatientUrl/en/corporate",
  '--build-arg', "NEXT_PUBLIC_API_URL=$ApiUrl",
  '--build-arg', 'NEXT_PUBLIC_MOBILE_PREVIEW_URL=/mobile/'
)

az acr build --registry $Acr --resource-group $Group --image api-server:demo --file apps/api-server/Dockerfile .
az acr build --registry $Acr --resource-group $Group --image web-patient:demo --file apps/web-patient/Dockerfile @PublicArgs .
az acr build --registry $Acr --resource-group $Group --image web-clinician:demo --file apps/web-clinician/Dockerfile @PublicArgs .
az acr build --registry $Acr --resource-group $Group --image web-admin:demo --file apps/web-admin/Dockerfile @PublicArgs .

$Registry = "$Acr.azurecr.io"
$AcrUser = az acr credential show --name $Acr --resource-group $Group --query username -o tsv
$AcrPassword = az acr credential show --name $Acr --resource-group $Group --query 'passwords[0].value' -o tsv
```

Create each app using the corresponding image, external ingress, target port (`4000` for API; `3000` for web), CPU `0.25`, memory `0.5Gi`, min replicas `0`, max replicas `1`, and the registry credentials above. API `CORS_ALLOWED_ORIGINS` must equal `$PatientUrl,$ClinicianUrl,$AdminUrl`. Do not set `DATABASE_URL` in offline mode.

```powershell
# Verify after creation
curl.exe "$ApiUrl/health"
curl.exe "$ApiUrl/demo/summary"
curl.exe "$PatientUrl/en/corporate"
curl.exe "$PatientUrl/mobile/"
```

Set a small Azure Cost Management budget/alert before use. Remove the evaluation resources after the demo by deleting only the newly created resource group, after verifying its name and contents.
