# Script para visualizar os logs do Event Manager

Write-Host "=====================================" -ForegroundColor Cyan
Write-Host "  Event Manager - Visualizador de Logs" -ForegroundColor Cyan
Write-Host "=====================================" -ForegroundColor Cyan
Write-Host ""

$scriptDir = Split-Path -Parent $MyInvocation.MyCommand.Path

$logs = @(
    @{Name="MongoDB"; File="mongodb.log"},
    @{Name="Backend"; File="backend.log"},
    @{Name="Frontend"; File="frontend.log"}
)

Write-Host "Selecione qual log deseja visualizar:" -ForegroundColor Yellow
Write-Host ""
Write-Host "1. MongoDB" -ForegroundColor White
Write-Host "2. Backend (Spring Boot)" -ForegroundColor White
Write-Host "3. Frontend (Next.js)" -ForegroundColor White
Write-Host "4. Ver TODOS os logs" -ForegroundColor White
Write-Host "5. Ver apenas ERROS" -ForegroundColor White
Write-Host ""

$choice = Read-Host "Sua escolha (1-5)"

function Show-Log {
    param($logFile, $name, $errorsOnly = $false)
    
    $fullPath = Join-Path $scriptDir $logFile
    
    if (Test-Path $fullPath) {
        Write-Host ""
        Write-Host "========== LOG: $name ==========" -ForegroundColor Cyan
        Write-Host ""
        
        if ($errorsOnly) {
            Get-Content $fullPath | Where-Object { 
                $_ -match "error|exception|failed|erro|falha|Exception|ERROR" 
            } | ForEach-Object {
                Write-Host $_ -ForegroundColor Red
            }
        } else {
            Get-Content $fullPath
        }
        
        Write-Host ""
        Write-Host "========== FIM DO LOG ==========" -ForegroundColor Cyan
        Write-Host ""
    } else {
        Write-Host "Log não encontrado: $fullPath" -ForegroundColor Yellow
    }
}

switch ($choice) {
    "1" { Show-Log "mongodb.log" "MongoDB" }
    "2" { Show-Log "backend.log" "Backend" }
    "3" { Show-Log "frontend.log" "Frontend" }
    "4" {
        foreach ($log in $logs) {
            Show-Log $log.File $log.Name
        }
    }
    "5" {
        Write-Host ""
        Write-Host "Buscando erros em todos os logs..." -ForegroundColor Yellow
        foreach ($log in $logs) {
            Show-Log $log.File $log.Name -errorsOnly $true
        }
    }
    default {
        Write-Host "Opção inválida!" -ForegroundColor Red
    }
}

Write-Host ""
Write-Host "Pressione qualquer tecla para sair..." -ForegroundColor Gray
$null = $Host.UI.RawUI.ReadKey("NoEcho,IncludeKeyDown")
