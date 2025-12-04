# Script para compilar o APK do mobile
Write-Host "=====================================" -ForegroundColor Cyan
Write-Host "  Compilando App Mobile Android" -ForegroundColor Cyan
Write-Host "=====================================" -ForegroundColor Cyan
Write-Host ""

$mobileDir = "C:\Users\edine\Repository\udesc\event-manager-mobile"

if (-not (Test-Path $mobileDir)) {
    Write-Host "ERRO: Diretório mobile não encontrado!" -ForegroundColor Red
    exit 1
}

Set-Location $mobileDir

Write-Host "Parando Gradle Daemons..." -ForegroundColor Yellow
& "$mobileDir\gradlew.bat" --stop

Write-Host ""
Write-Host "Limpando build anterior..." -ForegroundColor Yellow
& "$mobileDir\gradlew.bat" clean

Write-Host ""
Write-Host "Compilando APK Debug..." -ForegroundColor Green
Write-Host "Isso pode demorar alguns minutos na primeira vez..." -ForegroundColor Gray
Write-Host ""

& "$mobileDir\gradlew.bat" assembleDebug

if ($LASTEXITCODE -eq 0) {
    Write-Host ""
    Write-Host "=====================================" -ForegroundColor Green
    Write-Host "  COMPILAÇÃO CONCLUÍDA COM SUCESSO!" -ForegroundColor Green
    Write-Host "=====================================" -ForegroundColor Green
    Write-Host ""
    Write-Host "APK gerado em:" -ForegroundColor Cyan
    Write-Host "  $mobileDir\app\build\outputs\apk\debug\app-debug.apk" -ForegroundColor White
    Write-Host ""
    Write-Host "Para instalar no celular:" -ForegroundColor Yellow
    Write-Host "  1. Conecte o celular via USB com depuração ativada" -ForegroundColor White
    Write-Host "  2. Execute: .\gradlew.bat installDebug" -ForegroundColor White
    Write-Host "  Ou transfira o APK manualmente para o celular" -ForegroundColor White
} else {
    Write-Host ""
    Write-Host "=====================================" -ForegroundColor Red
    Write-Host "  ERRO NA COMPILAÇÃO!" -ForegroundColor Red
    Write-Host "=====================================" -ForegroundColor Red
    Write-Host ""
    Write-Host "Tente abrir o projeto no Android Studio:" -ForegroundColor Yellow
    Write-Host "  File → Open → $mobileDir" -ForegroundColor White
    exit 1
}
