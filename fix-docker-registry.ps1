# Docker Registry Fix Script
Write-Host "Fixing Docker registry issue..." -ForegroundColor Green

Write-Host "`nCurrent Error: Cannot pull image from hub-mirror.c.163.com" -ForegroundColor Red
Write-Host "Reason: NetEase mirror service may be discontinued`n" -ForegroundColor Yellow

# Docker config path
$dockerConfigPath = "$env:USERPROFILE\.docker"
$daemonJsonPath = "$dockerConfigPath\daemon.json"

Write-Host "Docker config path: $daemonJsonPath" -ForegroundColor Cyan

# Create .docker directory if not exists
if (!(Test-Path $dockerConfigPath)) {
    New-Item -ItemType Directory -Path $dockerConfigPath -Force
    Write-Host "Created Docker config directory" -ForegroundColor Green
}

# Recommended configuration
$daemonConfig = @{
    "registry-mirrors" = @(
        "https://registry.cn-hangzhou.aliyuncs.com",
        "https://mirror.ccs.tencentyun.com", 
        "https://docker.mirrors.ustc.edu.cn"
    )
} | ConvertTo-Json -Depth 3

Write-Host "`nRecommended configuration:" -ForegroundColor Cyan
Write-Host $daemonConfig

# Auto create config file
try {
    $daemonConfig | Out-File -FilePath $daemonJsonPath -Encoding UTF8
    Write-Host "`nConfig file created: $daemonJsonPath" -ForegroundColor Green
    
    Write-Host "Please restart Docker Desktop manually" -ForegroundColor Yellow
    Write-Host "Then run: docker-compose -f docker-compose.simple.yml up -d" -ForegroundColor Cyan
}
catch {
    Write-Host "Failed to create config file: $($_.Exception.Message)" -ForegroundColor Red
    Write-Host "Please configure manually via Docker Desktop Settings" -ForegroundColor Yellow
}

Write-Host "`nPress Enter to exit..."
Read-Host
