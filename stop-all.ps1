# Script para parar todos os serviços do Event Manager

Write-Host "=====================================" -ForegroundColor Cyan
Write-Host "  Event Manager - Parando Sistema" -ForegroundColor Cyan
Write-Host "=====================================" -ForegroundColor Cyan
Write-Host ""

# Função para matar processos nas portas
function Stop-ProcessOnPort {
    param(
        [int]$Port,
        [string]$ServiceName
    )
    
    Write-Host "Parando $ServiceName (porta $Port)..." -ForegroundColor Yellow
    
    $connections = Get-NetTCPConnection -LocalPort $Port -ErrorAction SilentlyContinue
    if ($connections) {
        foreach ($conn in $connections) {
            $process = Get-Process -Id $conn.OwningProcess -ErrorAction SilentlyContinue
            if ($process) {
                Write-Host "  Encerrando processo: $($process.Name) (PID: $($process.Id))" -ForegroundColor Gray
                Stop-Process -Id $process.Id -Force -ErrorAction SilentlyContinue
            }
        }
        Write-Host "$ServiceName parado!" -ForegroundColor Green
    } else {
        Write-Host "$ServiceName não estava rodando." -ForegroundColor Gray
    }
}

# Para Frontend (porta 3000)
Stop-ProcessOnPort -Port 3000 -ServiceName "Frontend (Next.js)"

# Para Backend (porta 8080)
Stop-ProcessOnPort -Port 8080 -ServiceName "Backend (Spring Boot)"

# Para MongoDB (porta 27017)
Write-Host "Parando MongoDB..." -ForegroundColor Yellow
$mongoProcess = Get-Process -Name "mongod" -ErrorAction SilentlyContinue
if ($mongoProcess) {
    Stop-Process -Name "mongod" -Force -ErrorAction SilentlyContinue
    Write-Host "MongoDB parado!" -ForegroundColor Green
} else {
    Write-Host "MongoDB não estava rodando." -ForegroundColor Gray
}

# Para processos Java (Maven/Spring Boot)
Write-Host "Parando processos Java (Maven)..." -ForegroundColor Yellow
$javaProcesses = Get-Process -Name "java" -ErrorAction SilentlyContinue
if ($javaProcesses) {
    foreach ($proc in $javaProcesses) {
        # Verifica se é relacionado ao Maven
        $commandLine = (Get-CimInstance Win32_Process -Filter "ProcessId = $($proc.Id)").CommandLine
        if ($commandLine -like "*maven*" -or $commandLine -like "*spring-boot*") {
            Write-Host "  Encerrando processo Java: PID $($proc.Id)" -ForegroundColor Gray
            Stop-Process -Id $proc.Id -Force -ErrorAction SilentlyContinue
        }
    }
    Write-Host "Processos Java parados!" -ForegroundColor Green
} else {
    Write-Host "Nenhum processo Java rodando." -ForegroundColor Gray
}

# Para processos Node.js
Write-Host "Parando processos Node.js..." -ForegroundColor Yellow
$nodeProcesses = Get-Process -Name "node" -ErrorAction SilentlyContinue
if ($nodeProcesses) {
    foreach ($proc in $nodeProcesses) {
        Write-Host "  Encerrando processo Node: PID $($proc.Id)" -ForegroundColor Gray
        Stop-Process -Id $proc.Id -Force -ErrorAction SilentlyContinue
    }
    Write-Host "Processos Node.js parados!" -ForegroundColor Green
} else {
    Write-Host "Nenhum processo Node.js rodando." -ForegroundColor Gray
}

Write-Host ""
Write-Host "=====================================" -ForegroundColor Green
Write-Host "  Todos os serviços foram parados!" -ForegroundColor Green
Write-Host "=====================================" -ForegroundColor Green
Write-Host ""
