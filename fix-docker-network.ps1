# PowerShell版本的Docker网络修复脚本
Write-Host "正在解决Docker网络连接问题..." -ForegroundColor Green

Write-Host ""
Write-Host "方案1: 禁用Docker代理设置" -ForegroundColor Yellow
Write-Host "请手动执行以下步骤："
Write-Host "1. 打开Docker Desktop"
Write-Host "2. 点击右上角设置图标"
Write-Host "3. 进入 Settings > Resources > Proxies"
Write-Host "4. 取消勾选 'Manual proxy configuration'"
Write-Host "5. 点击 'Apply & Restart'"
Write-Host ""

Write-Host "方案2: 配置Docker镜像源" -ForegroundColor Yellow
Write-Host "正在创建Docker配置文件..."

$dockerConfigDir = "$env:USERPROFILE\.docker"
if (!(Test-Path $dockerConfigDir)) {
    New-Item -ItemType Directory -Path $dockerConfigDir -Force
}

$daemonConfig = @{
    "registry-mirrors" = @(
        "https://docker.mirrors.ustc.edu.cn",
        "https://hub-mirror.c.163.com", 
        "https://mirror.baidubce.com"
    )
} | ConvertTo-Json -Depth 3

$configPath = "$dockerConfigDir\daemon.json"
$daemonConfig | Out-File -FilePath $configPath -Encoding UTF8

Write-Host "Docker镜像源配置已创建: $configPath" -ForegroundColor Green
Write-Host ""

Write-Host "方案3: 手动拉取镜像" -ForegroundColor Yellow
Write-Host "正在尝试手动拉取所需镜像..."

try {
    Write-Host "拉取MySQL镜像..." -ForegroundColor Cyan
    docker pull mysql:8.0
    
    Write-Host "拉取MinIO镜像..." -ForegroundColor Cyan
    docker pull minio/minio:latest
    
    Write-Host "拉取Nginx镜像..." -ForegroundColor Cyan
    docker pull nginx:alpine
    
    Write-Host "镜像拉取完成！" -ForegroundColor Green
} catch {
    Write-Host "镜像拉取失败，请检查网络连接或使用方案1禁用代理" -ForegroundColor Red
}

Write-Host ""
Write-Host "网络问题修复完成！" -ForegroundColor Green
Write-Host "现在可以运行: docker-compose up -d" -ForegroundColor Yellow
Write-Host ""
Read-Host "按任意键继续..."