# Script para preparar o projeto para envio
# Remove todas as pastas de build e dependências

Write-Host "=== PREPARANDO PROJETO PARA ENVIO ===" -ForegroundColor Green
Write-Host ""

$projectRoot = "C:\Users\edine\Repository\udesc"

# Lista de pastas a remover
$foldersToRemove = @(
    "event-manager-backend\target",
    "event-manager-backend\.mvn\wrapper\maven-wrapper.jar",
    "event-manager-frontend\node_modules",
    "event-manager-frontend\.next",
    "event-manager-frontend\out",
    "event-manager-mobile\.gradle",
    "event-manager-mobile\app\build",
    "event-manager-mobile\build",
    "event-manager-mobile\app\release"
)

$totalFreed = 0

foreach ($folder in $foldersToRemove) {
    $fullPath = Join-Path $projectRoot $folder
    
    if (Test-Path $fullPath) {
        Write-Host "Removendo: $folder" -ForegroundColor Yellow
        
        try {
            $size = (Get-ChildItem -Path $fullPath -Recurse -File -ErrorAction SilentlyContinue | 
                     Measure-Object -Property Length -Sum).Sum
            $sizeMB = [math]::Round($size / 1MB, 2)
            
            Remove-Item -Path $fullPath -Recurse -Force -ErrorAction Stop
            
            Write-Host "  ✓ Removido: $sizeMB MB" -ForegroundColor Green
            $totalFreed += $size
        }
        catch {
            Write-Host "  ✗ Erro ao remover: $_" -ForegroundColor Red
        }
    }
    else {
        Write-Host "  - Não existe: $folder" -ForegroundColor Gray
    }
}

Write-Host ""
Write-Host "=== RESUMO ===" -ForegroundColor Green
Write-Host "Total liberado: $([math]::Round($totalFreed / 1MB, 2)) MB" -ForegroundColor Cyan

# Calcular tamanho final
Write-Host ""
Write-Host "Calculando tamanho final do projeto..." -ForegroundColor Yellow

$finalSize = (Get-ChildItem -Path $projectRoot -Recurse -File -ErrorAction SilentlyContinue | 
              Measure-Object -Property Length -Sum).Sum
$finalSizeMB = [math]::Round($finalSize / 1MB, 2)

Write-Host "Tamanho final: $finalSizeMB MB" -ForegroundColor Cyan

if ($finalSizeMB -lt 50) {
    Write-Host ""
    Write-Host "✓ PROJETO PRONTO PARA ENVIO!" -ForegroundColor Green
    Write-Host ""
    Write-Host "Próximos passos:" -ForegroundColor Yellow
    Write-Host "1. Revisar README.md"
    Write-Host "2. Revisar PREPARACAO-ENVIO.md"
    Write-Host "3. Criar arquivo ZIP:"
    Write-Host "   Compress-Archive -Path '$projectRoot' -DestinationPath 'C:\Users\edine\Desktop\event-manager-system.zip'" -ForegroundColor Cyan
}
else {
    Write-Host ""
    Write-Host "⚠ ATENÇÃO: Projeto ainda muito grande ($finalSizeMB MB)" -ForegroundColor Red
    Write-Host "Verifique se todas as pastas de build foram removidas" -ForegroundColor Yellow
}
