# Script simplificado para rodar apenas com Java (sem Maven)

Write-Host "=====================================" -ForegroundColor Cyan
Write-Host "  Iniciando Backend (Modo Simples)" -ForegroundColor Cyan
Write-Host "=====================================" -ForegroundColor Cyan
Write-Host ""

$backendDir = "C:\Users\edine\Repository\udesc\event-manager-backend"

# Configura JAVA_HOME
$env:JAVA_HOME = "C:\Program Files\Java\jdk-21"
Write-Host "JAVA_HOME: $env:JAVA_HOME" -ForegroundColor Cyan

# Vai para o diretório do backend
cd $backendDir

Write-Host ""
Write-Host "Compilando o projeto com Maven Wrapper..." -ForegroundColor Yellow
Write-Host ""

# Compila o projeto
.\mvnw.cmd clean install -DskipTests

if ($LASTEXITCODE -eq 0) {
    Write-Host ""
    Write-Host "✓ Compilação bem-sucedida!" -ForegroundColor Green
    Write-Host ""
    Write-Host "Iniciando aplicação..." -ForegroundColor Yellow
    Write-Host ""
    
    # Roda a aplicação
    .\mvnw.cmd spring-boot:run
} else {
    Write-Host ""
    Write-Host "✗ Erro na compilação!" -ForegroundColor Red
    Write-Host ""
    Write-Host "Pressione qualquer tecla para sair..." -ForegroundColor Gray
    $null = $Host.UI.RawUI.ReadKey("NoEcho,IncludeKeyDown")
}
