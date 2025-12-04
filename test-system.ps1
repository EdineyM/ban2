# Script de Teste Completo Backend + Frontend
# Testa todas as funcionalidades do sistema

Write-Host "=====================================" -ForegroundColor Cyan
Write-Host "   TESTE COMPLETO DO SISTEMA" -ForegroundColor Cyan
Write-Host "=====================================" -ForegroundColor Cyan
Write-Host ""

# Função para testar endpoint
function Test-Endpoint {
    param(
        [string]$Url,
        [string]$Name,
        [string]$Method = "GET",
        [string]$Body = $null
    )
    
    try {
        $params = @{
            Uri = $Url
            Method = $Method
            TimeoutSec = 5
        }
        
        if ($Body) {
            $params.Body = $Body
            $params.ContentType = "application/json"
        }
        
        $response = Invoke-WebRequest @params
        Write-Host "✓ $Name" -ForegroundColor Green
        Write-Host "  Status: $($response.StatusCode)" -ForegroundColor Gray
        return $true
    }
    catch {
        Write-Host "✗ $Name" -ForegroundColor Red
        Write-Host "  Erro: $($_.Exception.Message)" -ForegroundColor Gray
        return $false
    }
}

# 1. VERIFICAR MONGODB
Write-Host "1. Verificando MongoDB..." -ForegroundColor Yellow
$mongoProcess = Get-Process -Name mongod -ErrorAction SilentlyContinue
if ($mongoProcess) {
    Write-Host "✓ MongoDB rodando (PID: $($mongoProcess.Id))" -ForegroundColor Green
} else {
    Write-Host "✗ MongoDB NÃO está rodando!" -ForegroundColor Red
    Write-Host "  Execute: mongod" -ForegroundColor Yellow
    exit 1
}
Write-Host ""

# 2. VERIFICAR BACKEND
Write-Host "2. Testando Backend (http://localhost:8080)..." -ForegroundColor Yellow
$backendReady = $false
$maxAttempts = 30
$attempt = 0

while (-not $backendReady -and $attempt -lt $maxAttempts) {
    $attempt++
    Write-Host "  Tentativa $attempt/$maxAttempts..." -ForegroundColor Gray
    
    try {
        $response = Invoke-WebRequest -Uri "http://localhost:8080/events" -Method GET -TimeoutSec 2
        $backendReady = $true
    }
    catch {
        Start-Sleep -Seconds 2
    }
}

if (-not $backendReady) {
    Write-Host "✗ Backend não está respondendo!" -ForegroundColor Red
    Write-Host "  Inicie o backend: cd event-manager-backend && .\mvnw.cmd spring-boot:run" -ForegroundColor Yellow
    exit 1
}

Write-Host "✓ Backend está respondendo!" -ForegroundColor Green
Write-Host ""

# 3. TESTAR ENDPOINTS DO BACKEND
Write-Host "3. Testando Endpoints da API..." -ForegroundColor Yellow
Write-Host ""

$endpoints = @(
    @{Url="http://localhost:8080/events"; Name="GET /events"},
    @{Url="http://localhost:8080/users"; Name="GET /users"},
    @{Url="http://localhost:8080/categories"; Name="GET /categories"},
    @{Url="http://localhost:8080/locations"; Name="GET /locations"},
    @{Url="http://localhost:8080/stands"; Name="GET /stands"},
    @{Url="http://localhost:8080/registrations"; Name="GET /registrations"},
    @{Url="http://localhost:8080/evaluations"; Name="GET /evaluations"},
    @{Url="http://localhost:8080/leads"; Name="GET /leads"}
)

$passedTests = 0
$totalTests = $endpoints.Count

foreach ($endpoint in $endpoints) {
    if (Test-Endpoint -Url $endpoint.Url -Name $endpoint.Name) {
        $passedTests++
    }
}

Write-Host ""
Write-Host "Resultado: $passedTests/$totalTests testes passaram" -ForegroundColor Cyan
Write-Host ""

# 4. TESTAR AUTENTICAÇÃO
Write-Host "4. Testando Autenticação..." -ForegroundColor Yellow

$loginBody = @{
    email = "admin@eventmanager.com"
    password = "admin123"
} | ConvertTo-Json

try {
    $response = Invoke-WebRequest -Uri "http://localhost:8080/auth/login" -Method POST -Body $loginBody -ContentType "application/json" -TimeoutSec 5
    $user = $response.Content | ConvertFrom-Json
    Write-Host "✓ Login bem-sucedido!" -ForegroundColor Green
    Write-Host "  Usuário: $($user.name)" -ForegroundColor Gray
    Write-Host "  Role: $($user.role)" -ForegroundColor Gray
    Write-Host "  Email: $($user.email)" -ForegroundColor Gray
}
catch {
    Write-Host "✗ Erro no login" -ForegroundColor Red
}
Write-Host ""

# 5. TESTAR DADOS INICIAIS
Write-Host "5. Verificando Dados Iniciais..." -ForegroundColor Yellow

try {
    $events = (Invoke-WebRequest -Uri "http://localhost:8080/events" -Method GET).Content | ConvertFrom-Json
    $users = (Invoke-WebRequest -Uri "http://localhost:8080/users" -Method GET).Content | ConvertFrom-Json
    $categories = (Invoke-WebRequest -Uri "http://localhost:8080/categories" -Method GET).Content | ConvertFrom-Json
    
    Write-Host "✓ Eventos cadastrados: $($events.Count)" -ForegroundColor Green
    Write-Host "✓ Usuários cadastrados: $($users.Count)" -ForegroundColor Green
    Write-Host "✓ Categorias cadastradas: $($categories.Count)" -ForegroundColor Green
    
    if ($events.Count -gt 0) {
        Write-Host ""
        Write-Host "  Exemplos de eventos:" -ForegroundColor Cyan
        $events | Select-Object -First 3 | ForEach-Object {
            Write-Host "  - $($_.name) ($($_.status))" -ForegroundColor Gray
        }
    }
}
catch {
    Write-Host "✗ Erro ao buscar dados iniciais" -ForegroundColor Red
}
Write-Host ""

# 6. VERIFICAR FRONTEND
Write-Host "6. Testando Frontend (http://localhost:3000)..." -ForegroundColor Yellow

$frontendReady = $false
$maxAttempts = 15
$attempt = 0

while (-not $frontendReady -and $attempt -lt $maxAttempts) {
    $attempt++
    Write-Host "  Tentativa $attempt/$maxAttempts..." -ForegroundColor Gray
    
    try {
        $response = Invoke-WebRequest -Uri "http://localhost:3000" -Method GET -TimeoutSec 2
        $frontendReady = $true
    }
    catch {
        Start-Sleep -Seconds 2
    }
}

if ($frontendReady) {
    Write-Host "✓ Frontend está respondendo!" -ForegroundColor Green
    Write-Host ""
    Write-Host "Acesse: http://localhost:3000" -ForegroundColor Cyan
} else {
    Write-Host "✗ Frontend não está respondendo" -ForegroundColor Red
    Write-Host "  Inicie o frontend: cd event-manager-frontend && npm run dev" -ForegroundColor Yellow
}
Write-Host ""

# RESUMO FINAL
Write-Host "=====================================" -ForegroundColor Cyan
Write-Host "         RESUMO DO TESTE" -ForegroundColor Cyan
Write-Host "=====================================" -ForegroundColor Cyan
Write-Host ""

if ($mongoProcess -and $backendReady -and $frontendReady -and $passedTests -eq $totalTests) {
    Write-Host "✓ TODOS OS TESTES PASSARAM!" -ForegroundColor Green
    Write-Host ""
    Write-Host "Sistema pronto para uso:" -ForegroundColor Cyan
    Write-Host "  Frontend: http://localhost:3000" -ForegroundColor White
    Write-Host "  Backend API: http://localhost:8080" -ForegroundColor White
    Write-Host ""
    Write-Host "Credenciais de teste:" -ForegroundColor Yellow
    Write-Host "  Admin: admin@eventmanager.com / admin123" -ForegroundColor White
    Write-Host "  Organizador: maria@techconf.com / maria123" -ForegroundColor White
    Write-Host "  Participante: joao@email.com / joao123" -ForegroundColor White
} else {
    Write-Host "⚠ ALGUNS TESTES FALHARAM" -ForegroundColor Yellow
    Write-Host ""
    Write-Host "Verifique:" -ForegroundColor Yellow
    if (-not $mongoProcess) { Write-Host "  - MongoDB não está rodando" -ForegroundColor Red }
    if (-not $backendReady) { Write-Host "  - Backend não está respondendo" -ForegroundColor Red }
    if (-not $frontendReady) { Write-Host "  - Frontend não está respondendo" -ForegroundColor Red }
    if ($passedTests -lt $totalTests) { Write-Host "  - $($totalTests - $passedTests) endpoints falharam" -ForegroundColor Red }
}

Write-Host ""
Write-Host "=====================================" -ForegroundColor Cyan
