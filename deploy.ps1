param(
    [Parameter(Mandatory=$true)]
    [string]$Bucket,
    [switch]$Prod
)

if (-not (Get-Command "aws" -ErrorAction SilentlyContinue)) {
    Write-Host "AWS CLI not found. Install it from https://aws.amazon.com/cli/" -ForegroundColor Red
    exit 1
}

Write-Host "Building project..." -ForegroundColor Cyan
npm run build
if ($LASTEXITCODE -ne 0) {
    Write-Host "Build failed!" -ForegroundColor Red
    exit 1
}

if ($Prod) {
    Write-Host "Deploying to s3://$Bucket (production with cache headers)..." -ForegroundColor Cyan
    aws s3 sync ./dist s3://$Bucket --delete --cache-control "public, max-age=31536000, immutable" --exclude "*.html"
    aws s3 sync ./dist s3://$Bucket --delete --cache-control "public, max-age=0, must-revalidate" --include "*.html"
} else {
    Write-Host "Deploying to s3://$Bucket..." -ForegroundColor Cyan
    aws s3 sync ./dist s3://$Bucket --delete
}

if ($LASTEXITCODE -eq 0) {
    Write-Host "Deploy complete!" -ForegroundColor Green
} else {
    Write-Host "Deploy failed!" -ForegroundColor Red
}
