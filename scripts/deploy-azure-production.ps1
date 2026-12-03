<#
.SYNOPSIS
    Deploy TherapySculpt production using the bound custom domains.
.DESCRIPTION
    Thin production entrypoint over deploy-azure.ps1. NEXT_PUBLIC_* values are
    baked into the Next.js images, so this is the entrypoint for public releases.
#>
[CmdletBinding()]
param(
    [string]$Location = 'uaenorth',
    [string]$ResourceGroup = 'TherapySculpt',
    [string]$PostgresAdminPassword = $env:POSTGRES_ADMIN_PASSWORD,
    [string]$PublicApiUrl = 'https://api.therapysculpt.tech',
    [string]$PublicPatientUrl = 'https://patient.therapysculpt.tech',
    [string]$PublicClinicianUrl = 'https://clinician.therapysculpt.tech',
    [string]$PublicAdminUrl = 'https://admin.therapysculpt.tech',
    [string]$PublicCorporateUrl = 'https://therapysculpt.tech/en/corporate'
)

$deploymentScript = Join-Path $PSScriptRoot 'deploy-azure.ps1'
$deploymentArgs = @{
    Location = $Location
    ResourceGroup = $ResourceGroup
    AcrName = 'acrtherapysculptuae'
    PostgresServer = 'psql-therapysculpt-uaenorth'
    PostgresDb = 'therapysculpt'
    PostgresAdminUser = 'tsadmin'
    RedisName = 'redis-therapysculpt-uaenorth'
    LogAnalyticsWorkspace = 'log-therapysculpt-uaenorth'
    ContainerAppsEnv = 'cae-therapysculpt-uaenorth'
    PublicApiUrl = $PublicApiUrl
    PublicPatientUrl = $PublicPatientUrl
    PublicClinicianUrl = $PublicClinicianUrl
    PublicAdminUrl = $PublicAdminUrl
    PublicCorporateUrl = $PublicCorporateUrl
}
if ($PostgresAdminPassword) { $deploymentArgs.PostgresAdminPassword = $PostgresAdminPassword }

& $deploymentScript @deploymentArgs
if ($LASTEXITCODE -ne 0) { exit $LASTEXITCODE }