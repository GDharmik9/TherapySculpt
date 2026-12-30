<#
.SYNOPSIS
    TherapySculpt - provision a single EC2 instance in ap-south-1 (Mumbai)
    for the self-hosted Docker stack (Option A). Database cost: $0 (no RDS).

.DESCRIPTION
    Creates:
      - EC2 key pair (saved as a .pem in the current directory)
      - Security group (SSH from your IP; HTTP/HTTPS from anywhere)
      - One Ubuntu 22.04 LTS arm64 instance with the bootstrap user-data
      - An Elastic IP associated to the instance
    Then prints the next steps (Route 53 records + SSH command).

    Requires: AWS CLI v2 configured ("aws configure") with permissions to
    create EC2 + SSM + EIP resources.

.EXAMPLE
    ./scripts/aws/provision-ec2.ps1 -Region ap-south-1 -InstanceType t4g.medium
#>
[CmdletBinding()]
param(
    [string]$Region       = "ap-south-1",
    [string]$InstanceType = "t4g.medium",
    [string]$KeyName      = "therapysculpt-key",
    [string]$NameTag      = "therapysculpt",
    [int]$VolumeGb        = 30,
    [string]$RepoUrl      = "https://github.com/GDharmik9/TherapySculpt.git",
    [string]$RepoBranch   = 'dev#v.1'
)

$ErrorActionPreference = "Stop"

function Assert-AwsCli {
    if (-not (Get-Command aws -ErrorAction SilentlyContinue)) {
        throw "AWS CLI not found. Install AWS CLI v2 and run 'aws configure'."
    }
    aws sts get-caller-identity --output table
    if ($LASTEXITCODE -ne 0) { throw "AWS CLI is not authenticated. Run 'aws configure'." }
}

Write-Host "==> Verifying AWS credentials" -ForegroundColor Cyan
Assert-AwsCli

# --- 1. Ubuntu 22.04 LTS arm64 AMI ------------------------------------------
Write-Host "==> Resolving Ubuntu 22.04 LTS arm64 AMI in $Region" -ForegroundColor Cyan
$AmiId = aws ssm get-parameter --region $Region `
    --name "/aws/service/canonical/ubuntu/server/22.04/stable/current/arm64/hvm/ebs-gp2/ami-id" `
    --query "Parameter.Value" --output text
Write-Host "    AMI: $AmiId"

# --- 2. Key pair -------------------------------------------------------------
$PemPath = Join-Path (Get-Location) "$KeyName.pem"
if (-not (Test-Path $PemPath)) {
    Write-Host "==> Creating key pair '$KeyName'" -ForegroundColor Cyan
    $material = aws ec2 create-key-pair --region $Region --key-name $KeyName `
        --query "KeyMaterial" --output text
    $material | Out-File -Encoding ascii -FilePath $PemPath
    Write-Host "    Saved private key: $PemPath" -ForegroundColor Green
} else {
    Write-Host "==> Reusing existing key file $PemPath" -ForegroundColor Yellow
}

# --- 3. Security group -------------------------------------------------------
Write-Host "==> Preparing security group '$NameTag-sg'" -ForegroundColor Cyan
$VpcId = aws ec2 describe-vpcs --region $Region --filters "Name=isDefault,Values=true" `
    --query "Vpcs[0].VpcId" --output text

$ExistingSg = aws ec2 describe-security-groups --region $Region `
    --filters "Name=group-name,Values=$NameTag-sg" --query "SecurityGroups[0].GroupId" --output text
if ($ExistingSg -and $ExistingSg -ne "None") {
    $SgId = $ExistingSg
    Write-Host "    Reusing security group $SgId" -ForegroundColor Yellow
} else {
    $SgId = aws ec2 create-security-group --region $Region --group-name "$NameTag-sg" `
        --description "TherapySculpt web (80/443) + SSH" --vpc-id $VpcId `
        --query "GroupId" --output text
    Write-Host "    Created security group $SgId"

    $MyIp = (Invoke-RestMethod -Uri "https://api.ipify.org")
    aws ec2 authorize-security-group-ingress --region $Region --group-id $SgId `
        --protocol tcp --port 22 --cidr "$MyIp/32" | Out-Null
    aws ec2 authorize-security-group-ingress --region $Region --group-id $SgId `
        --protocol tcp --port 80 --cidr "0.0.0.0/0" | Out-Null
    aws ec2 authorize-security-group-ingress --region $Region --group-id $SgId `
        --protocol tcp --port 443 --cidr "0.0.0.0/0" | Out-Null
    Write-Host "    Opened 22 (your IP $MyIp), 80, 443"
}

# --- 4. Launch instance ------------------------------------------------------
$UserData = Join-Path (Get-Location) "scripts/aws/ec2-user-data.sh"
if (-not (Test-Path $UserData)) { throw "User-data script not found: $UserData" }

Write-Host "==> Launching $InstanceType instance in $Region" -ForegroundColor Cyan
$InstanceId = aws ec2 run-instances --region $Region `
    --image-id $AmiId `
    --instance-type $InstanceType `
    --key-name $KeyName `
    --security-group-ids $SgId `
    --count 1 `
    --user-data "file://$UserData" `
    --block-device-mappings "[{`"DeviceName`":`"/dev/sda1`",`"Ebs`":{`"VolumeSize`":$VolumeGb,`"VolumeType`":`"gp3`",`"DeleteOnTermination`":true}}]" `
    --tag-specifications "ResourceType=instance,Tags=[{Key=Name,Value=$NameTag}]" `
    --query "Instances[0].InstanceId" --output text
Write-Host "    Instance: $InstanceId"

Write-Host "==> Waiting for instance to be running"
aws ec2 wait instance-running --region $Region --instance-ids $InstanceId

# --- 5. Elastic IP -----------------------------------------------------------
Write-Host "==> Allocating and associating Elastic IP" -ForegroundColor Cyan
$AllocId = aws ec2 allocate-address --region $Region --domain vpc --query "AllocationId" --output text
aws ec2 associate-address --region $Region --instance-id $InstanceId --allocation-id $AllocId | Out-Null
$PublicIp = aws ec2 describe-addresses --region $Region --allocation-ids $AllocId `
    --query "Addresses[0].PublicIp" --output text

Write-Host ""
Write-Host "===============================================================================" -ForegroundColor Green
Write-Host " TherapySculpt EC2 is running" -ForegroundColor Green
Write-Host "===============================================================================" -ForegroundColor Green
Write-Host " Region        : $Region"
Write-Host " Instance      : $InstanceId ($InstanceType)"
Write-Host " Elastic IP    : $PublicIp"
Write-Host " SSH           : ssh -i $PemPath ubuntu@$PublicIp"
Write-Host ""
Write-Host " NEXT: point these DNS A records at $PublicIp" -ForegroundColor Cyan
Write-Host "   therapysculpt.in             -> $PublicIp  (web-corporate)"
Write-Host "   www.therapysculpt.in         -> $PublicIp"
Write-Host "   patient.therapysculpt.tech   -> $PublicIp  (web-patient)"
Write-Host "   clinician.therapysculpt.tech -> $PublicIp  (web-clinician)"
Write-Host "   admin.therapysculpt.tech     -> $PublicIp  (web-admin)"
Write-Host "   api.therapysculpt.tech       -> $PublicIp  (api-server)"
Write-Host ""
Write-Host " First boot builds images (20-40 min). Watch progress with:" -ForegroundColor Cyan
Write-Host "   ssh -i $PemPath ubuntu@$PublicIp 'tail -f /var/log/therapysculpt-bootstrap.log'" -ForegroundColor Cyan
Write-Host "===============================================================================" -ForegroundColor Green
