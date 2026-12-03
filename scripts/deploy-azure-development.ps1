<#
.SYNOPSIS
    Deploy an isolated TherapySculpt development environment for pre-production checks.
.DESCRIPTION
    Uses separate development resources and ACA ingress URLs. It does not point
    development navigation at the public custom domains.
#>
[CmdletBinding()]
param(
    [string]$Location = 'uaenorth',
    [string]$ResourceGroup = 'rg-therapysculpt-dev-uaenorth',
    [string]$AcrName = 'acrtherapysculptdevuae',
    [string]$PostgresServer = 'psql-therapysculpt-dev-uaenorth',
    [string]$PostgresDb = 'therapysculptdev',
    [string]$PostgresAdminUser = 'tsadmin',
    [string]$PostgresAdminPassword = $env:POSTGRES_ADMIN_PASSWORD,
    [string]$RedisName = 'redis-therapysculpt-dev-uaenorth',
    [string]$LogAnalyticsWorkspace = 'log-therapysculpt-dev-uaenorth',
    [string]$ContainerAppsEnv = 'cae-therapysculpt-dev-uaenorth'
)

$deploymentScript = Join-Path $PSScriptRoot 'deploy-azure.ps1'
$deploymentArgs = @{
    Location = $Location
    ResourceGroup = $ResourceGroup
    AcrName = $AcrName
    PostgresServer = $PostgresServer
    PostgresDb = $PostgresDb
    PostgresAdminUser = $PostgresAdminUser
    RedisName = $RedisName
    LogAnalyticsWorkspace = $LogAnalyticsWorkspace
    ContainerAppsEnv = $ContainerAppsEnv
    UseContainerAppIngressUrls = $true
}
if ($PostgresAdminPassword) { $deploymentArgs.PostgresAdminPassword = $PostgresAdminPassword }

& $deploymentScript @deploymentArgs
if ($LASTEXITCODE -ne 0) { exit $LASTEXITCODE }