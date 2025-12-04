# Script para iniciar todo o projeto Event Manager
# Executa MongoDB, Backend e Frontend simultaneamente

Write-Host "=====================================" -ForegroundColor Cyan
Write-Host "  Event Manager - Iniciando Sistema" -ForegroundColor Cyan
Write-Host "=====================================" -ForegroundColor Cyan
Write-Host ""

# Verifica se MongoDB está instalado
Write-Host "[1/4] Verificando MongoDB..." -ForegroundColor Yellow

# Tenta encontrar MongoDB em locais comuns se não estiver no PATH
$mongodCmd = Get-Command mongod -ErrorAction SilentlyContinue
if (-not $mongodCmd) {
    # Locais comuns de instalação do MongoDB
    $mongoLocations = @(
        "C:\Program Files\MongoDB\Server\*\bin",
        "C:\Program Files\MongoDB\Server\7.0\bin",
        "C:\Program Files\MongoDB\Server\6.0\bin",
        "C:\Program Files\MongoDB\Server\5.0\bin",
        "$env:ProgramFiles\MongoDB\Server\*\bin",
        "C:\mongodb\bin"
    )
    
    $mongoPath = $null
    foreach ($location in $mongoLocations) {
        $found = Get-ChildItem $location -ErrorAction SilentlyContinue | Where-Object { $_.Name -eq "mongod.exe" } | Select-Object -First 1
        if ($found) {
            $mongoPath = Split-Path $found.FullName -Parent
            break
        }
    }
    
    if ($mongoPath) {
        Write-Host "MongoDB encontrado em: $mongoPath" -ForegroundColor Cyan
        $env:PATH = "$mongoPath;$env:PATH"
        $mongodCmd = Get-Command mongod -ErrorAction SilentlyContinue
    }
}

if (-not $mongodCmd) {
    Write-Host "ERRO: MongoDB não encontrado!" -ForegroundColor Red
    Write-Host "Instale o MongoDB: https://www.mongodb.com/try/download/community" -ForegroundColor Red
    Write-Host "Ou adicione o MongoDB ao PATH do sistema." -ForegroundColor Red
    exit 1
}
Write-Host "MongoDB encontrado!" -ForegroundColor Green

# Verifica se Java está instalado
Write-Host "[2/4] Verificando Java..." -ForegroundColor Yellow
if (-not (Get-Command java -ErrorAction SilentlyContinue)) {
    Write-Host "ERRO: Java não encontrado!" -ForegroundColor Red
    Write-Host "Instale o Java 21: https://adoptium.net/" -ForegroundColor Red
    exit 1
}
$javaVersion = java -version 2>&1 | Select-String -Pattern 'version "(\d+)'
Write-Host "Java encontrado: $javaVersion" -ForegroundColor Green

# Verifica se Node.js está instalado
Write-Host "[3/4] Verificando Node.js..." -ForegroundColor Yellow
if (-not (Get-Command node -ErrorAction SilentlyContinue)) {
    Write-Host "ERRO: Node.js não encontrado!" -ForegroundColor Red
    Write-Host "Instale o Node.js: https://nodejs.org/" -ForegroundColor Red
    exit 1
}
$nodeVersion = node --version
Write-Host "Node.js encontrado: $nodeVersion" -ForegroundColor Green

Write-Host "[4/4] Verificando Maven..." -ForegroundColor Yellow

# Verifica Maven ou Maven Wrapper
$mvnCommand = $null
$backendDir = Join-Path $PSScriptRoot "event-manager-backend"

if (Get-Command mvn -ErrorAction SilentlyContinue) {
    $mvnCommand = "mvn"
    $mvnVersion = mvn --version | Select-String -Pattern 'Apache Maven'
    Write-Host "Maven encontrado: $mvnVersion" -ForegroundColor Green
} elseif (Test-Path (Join-Path $backendDir "mvnw.cmd")) {
    $mvnCommand = ".\mvnw.cmd"
    Write-Host "Maven Wrapper encontrado no projeto!" -ForegroundColor Green
} else {
    Write-Host "Maven não encontrado. Baixando Maven Wrapper para o projeto..." -ForegroundColor Yellow
    
    # Cria Maven Wrapper no projeto
    if (Test-Path $backendDir) {
        Push-Location $backendDir
        
        # Baixa e instala Maven Wrapper usando o instalador online
        try {
            Invoke-WebRequest -Uri "https://repo.maven.apache.org/maven2/org/apache/maven/wrapper/maven-wrapper-distribution/3.2.0/maven-wrapper-distribution-3.2.0-bin.zip" -OutFile "maven-wrapper.zip"
            Expand-Archive -Path "maven-wrapper.zip" -DestinationPath ".mvn/wrapper" -Force
            Remove-Item "maven-wrapper.zip"
            
            # Cria scripts mvnw
            @"
@REM Maven Wrapper startup script
@echo off
set MAVEN_PROJECTBASEDIR=%~dp0
set WRAPPER_JAR="%MAVEN_PROJECTBASEDIR%.mvn\wrapper\maven-wrapper.jar"
set WRAPPER_LAUNCHER=org.apache.maven.wrapper.MavenWrapperMain
java -jar %WRAPPER_JAR% %WRAPPER_LAUNCHER% %*
"@ | Out-File -FilePath "mvnw.cmd" -Encoding ASCII
            
            chmod +x mvnw.cmd 2>$null
            $mvnCommand = ".\mvnw.cmd"
            Write-Host "Maven Wrapper instalado com sucesso!" -ForegroundColor Green
        } catch {
            Write-Host "Não foi possível instalar Maven Wrapper automaticamente." -ForegroundColor Yellow
            Write-Host "Execute manualmente no backend: mvn wrapper:wrapper" -ForegroundColor Yellow
            Write-Host "Ou instale o Maven: https://maven.apache.org/download.cgi" -ForegroundColor Yellow
            Pop-Location
            exit 1
        }
        
        Pop-Location
    }
}

Write-Host ""
Write-Host "=====================================" -ForegroundColor Cyan
Write-Host "  Todas as dependências OK!" -ForegroundColor Green
Write-Host "=====================================" -ForegroundColor Cyan
Write-Host ""

# Pergunta se deseja inicializar o banco de dados
Write-Host "Deseja inicializar o banco de dados com dados de exemplo?" -ForegroundColor Yellow
Write-Host "(Digite 's' para SIM ou 'n' para NÃO)" -ForegroundColor Yellow
$initDb = Read-Host "Sua escolha"

# Define diretórios
$scriptDir = Split-Path -Parent $MyInvocation.MyCommand.Path
$backendDir = Join-Path $scriptDir "event-manager-backend"
$frontendDir = Join-Path $scriptDir "event-manager-frontend"
$mongoInitScript = Join-Path $scriptDir "mongodb-init.js"

# Verifica se os diretórios existem
if (-not (Test-Path $backendDir)) {
    Write-Host "ERRO: Diretório backend não encontrado: $backendDir" -ForegroundColor Red
    exit 1
}

if (-not (Test-Path $frontendDir)) {
    Write-Host "ERRO: Diretório frontend não encontrado: $frontendDir" -ForegroundColor Red
    exit 1
}

Write-Host ""
Write-Host "=====================================" -ForegroundColor Cyan
Write-Host "  Iniciando Serviços..." -ForegroundColor Cyan
Write-Host "=====================================" -ForegroundColor Cyan
Write-Host ""

# Função para matar processos nas portas
function Stop-ProcessOnPort {
    param([int]$Port)
    
    $connections = Get-NetTCPConnection -LocalPort $Port -ErrorAction SilentlyContinue
    foreach ($conn in $connections) {
        $process = Get-Process -Id $conn.OwningProcess -ErrorAction SilentlyContinue
        if ($process) {
            Write-Host "Encerrando processo na porta ${Port}: $($process.Name)" -ForegroundColor Yellow
            Stop-Process -Id $process.Id -Force -ErrorAction SilentlyContinue
        }
    }
}

# Libera as portas se estiverem em uso
Write-Host "Verificando portas..." -ForegroundColor Yellow
Stop-ProcessOnPort -Port 27017  # MongoDB
Stop-ProcessOnPort -Port 8080   # Backend
Stop-ProcessOnPort -Port 3000   # Frontend
Start-Sleep -Seconds 2

# Inicia MongoDB
Write-Host ""
Write-Host "[1/3] Iniciando MongoDB na porta 27017..." -ForegroundColor Cyan

# Cria diretório de dados se não existir
$mongoDataPath = Join-Path $scriptDir "mongodb-data"
if (-not (Test-Path $mongoDataPath)) {
    Write-Host "Criando diretório de dados: $mongoDataPath" -ForegroundColor Cyan
    New-Item -ItemType Directory -Path $mongoDataPath -Force | Out-Null
}

# Verifica se MongoDB já está rodando
$mongoRunning = Get-NetTCPConnection -LocalPort 27017 -ErrorAction SilentlyContinue
if ($mongoRunning) {
    Write-Host "MongoDB já está rodando na porta 27017!" -ForegroundColor Green
} else {
    # Inicia MongoDB
    $mongoLogPath = Join-Path $scriptDir "mongodb.log"
    Start-Process -FilePath "mongod" -ArgumentList "--dbpath", "`"$mongoDataPath`"", "--logpath", "`"$mongoLogPath`"" -WindowStyle Hidden
    Write-Host "MongoDB iniciado!" -ForegroundColor Green
    Write-Host "Dados: $mongoDataPath" -ForegroundColor Gray
    Write-Host "Log: $mongoLogPath" -ForegroundColor Gray
    Start-Sleep -Seconds 5
}

# Inicializa o banco de dados se solicitado
if ($initDb -eq 's' -or $initDb -eq 'S') {
    if (Test-Path $mongoInitScript) {
        Write-Host ""
        Write-Host "Inicializando banco de dados..." -ForegroundColor Cyan
        
        # Tenta usar mongosh (MongoDB Shell moderno)
        $mongoshCmd = Get-Command mongosh -ErrorAction SilentlyContinue
        if ($mongoshCmd) {
            Get-Content "$mongoInitScript" | mongosh
        } else {
            # Fallback para mongo (versão antiga)
            $mongoCmd = Get-Command mongo -ErrorAction SilentlyContinue
            if ($mongoCmd) {
                Get-Content "$mongoInitScript" | mongo
            } else {
                Write-Host "AVISO: mongosh/mongo não encontrado. Inicialize manualmente com:" -ForegroundColor Yellow
                Write-Host "Get-Content mongodb-init.js | mongosh" -ForegroundColor White
            }
        }
        Write-Host "Banco de dados inicializado!" -ForegroundColor Green
    } else {
        Write-Host "AVISO: Script mongodb-init.js não encontrado em: $mongoInitScript" -ForegroundColor Yellow
    }
}

# Inicia Backend (Spring Boot)
Write-Host ""
Write-Host "[2/3] Iniciando Backend (Spring Boot) na porta 8080..." -ForegroundColor Cyan
Write-Host "Aguarde, o Maven está baixando dependências e compilando..." -ForegroundColor Yellow

# Configura JAVA_HOME se não estiver definido
if (-not $env:JAVA_HOME) {
    $javaLocations = @(
        "C:\Program Files\Java\jdk-21",
        "C:\Program Files\Java\jdk-17",
        "C:\Program Files\Eclipse Adoptium\jdk-21",
        "C:\Program Files\Eclipse Adoptium\jdk-17"
    )
    
    foreach ($location in $javaLocations) {
        if (Test-Path $location) {
            $env:JAVA_HOME = $location
            Write-Host "JAVA_HOME definido: $location" -ForegroundColor Cyan
            break
        }
    }
}

# Usa o comando Maven detectado (mvn ou mvnw.cmd)
$mavenCmd = if ($mvnCommand -eq "mvn") { "mvn" } else { ".\mvnw.cmd" }
$backendLogFile = Join-Path $scriptDir "backend.log"
$backendProcess = Start-Process -FilePath "powershell" -ArgumentList "-NoExit", "-Command", "`$env:JAVA_HOME='$env:JAVA_HOME'; cd '$backendDir'; Write-Host 'Backend Spring Boot - Event Manager' -ForegroundColor Green; Write-Host 'Log salvo em: $backendLogFile' -ForegroundColor Yellow; $mavenCmd spring-boot:run 2>&1 | Tee-Object -FilePath '$backendLogFile'" -PassThru
Write-Host "Backend iniciado (aguardando startup)..." -ForegroundColor Green
Write-Host "Log do backend: $backendLogFile" -ForegroundColor Cyan
Start-Sleep -Seconds 15  # Aguarda Spring Boot iniciar

# Verifica se precisa instalar dependências do frontend
$nodeModulesPath = Join-Path $frontendDir "node_modules"
if (-not (Test-Path $nodeModulesPath)) {
    Write-Host ""
    Write-Host "Instalando dependências do frontend..." -ForegroundColor Cyan
    Set-Location $frontendDir
    npm install
    if ($LASTEXITCODE -ne 0) {
        Write-Host "ERRO: Falha ao instalar dependências do frontend!" -ForegroundColor Red
        exit 1
    }
    Write-Host "Dependências instaladas com sucesso!" -ForegroundColor Green
    Set-Location $scriptDir
}

# Inicia Frontend (Next.js)
Write-Host ""
Write-Host "[3/4] Iniciando Frontend (Next.js) na porta 3000..." -ForegroundColor Cyan
$frontendLogFile = Join-Path $scriptDir "frontend.log"
$frontendProcess = Start-Process -FilePath "powershell" -ArgumentList "-NoExit", "-Command", "cd '$frontendDir'; Write-Host 'Frontend Next.js - Event Manager' -ForegroundColor Blue; Write-Host 'Log salvo em: $frontendLogFile' -ForegroundColor Yellow; npm run dev 2>&1 | Tee-Object -FilePath '$frontendLogFile'" -PassThru
Write-Host "Frontend iniciado!" -ForegroundColor Green
Write-Host "Log do frontend: $frontendLogFile" -ForegroundColor Cyan

# Inicia Mobile (Android - Gradle Build)
Write-Host ""
Write-Host "[4/4] Configurando Mobile Android..." -ForegroundColor Cyan
$mobileDir = Join-Path $scriptDir "event-manager-mobile"

if (Test-Path $mobileDir) {
    # Verifica se Android Studio está instalado
    $androidStudioPaths = @(
        "$env:LOCALAPPDATA\Android\Sdk",
        "$env:ProgramFiles\Android\Android Studio",
        "C:\Program Files\Android\Android Studio"
    )
    
    $androidSdkFound = $false
    foreach ($path in $androidStudioPaths) {
        if (Test-Path $path) {
            Write-Host "Android SDK encontrado: $path" -ForegroundColor Green
            $androidSdkFound = $true
            break
        }
    }
    
    if (-not $androidSdkFound) {
        Write-Host "Android SDK não encontrado. Pulando build do mobile." -ForegroundColor Yellow
        Write-Host "Para compilar o app Android:" -ForegroundColor Cyan
        Write-Host "  1. Instale o Android Studio: https://developer.android.com/studio" -ForegroundColor White
        Write-Host "  2. Abra o projeto em: $mobileDir" -ForegroundColor White
        Write-Host "  3. Execute via Android Studio ou: ./gradlew assembleDebug" -ForegroundColor White
    } else {
        Write-Host "Projeto mobile disponível em: $mobileDir" -ForegroundColor Green
        Write-Host "Para compilar e instalar no celular:" -ForegroundColor Cyan
        Write-Host "  1. Conecte o celular via USB com depuração ativada" -ForegroundColor White
        Write-Host "  2. Execute: cd $mobileDir && ./gradlew installDebug" -ForegroundColor White
        Write-Host "  Ou abra no Android Studio e clique em Run (▶️)" -ForegroundColor White
        Write-Host ""
        Write-Host "API configurada para: http://192.168.1.3:8080/api/" -ForegroundColor Yellow
        Write-Host "Certifique-se que o celular está na mesma rede Wi-Fi!" -ForegroundColor Yellow
    }
} else {
    Write-Host "Projeto mobile não encontrado em: $mobileDir" -ForegroundColor Yellow
}

Write-Host ""
Write-Host "=====================================" -ForegroundColor Green
Write-Host "  SISTEMA INICIADO COM SUCESSO!" -ForegroundColor Green
Write-Host "=====================================" -ForegroundColor Green
Write-Host ""
Write-Host "Acesse a aplicação em:" -ForegroundColor Cyan
Write-Host "  Frontend Web:     http://localhost:3000" -ForegroundColor White
Write-Host "  Backend API:      http://localhost:8080/api" -ForegroundColor White
Write-Host "  MongoDB:          mongodb://localhost:27017" -ForegroundColor White
Write-Host ""
Write-Host "Acesso via Celular (mesma rede Wi-Fi):" -ForegroundColor Cyan
Write-Host "  Frontend Web:     http://192.168.1.3:3000" -ForegroundColor White
Write-Host "  Backend API:      http://192.168.1.3:8080/api" -ForegroundColor White
Write-Host "  Mobile Android:   Compile e instale o APK (instruções acima)" -ForegroundColor White
Write-Host ""
Write-Host "Para encerrar o sistema:" -ForegroundColor Yellow
Write-Host "  1. Feche as janelas do Backend e Frontend" -ForegroundColor White
Write-Host "  2. Execute: taskkill /F /IM mongod.exe" -ForegroundColor White
Write-Host "  Ou execute o script: .\stop-all.ps1" -ForegroundColor White
Write-Host ""
Write-Host "Logs salvos em:" -ForegroundColor Cyan
Write-Host "  MongoDB:  $scriptDir\mongodb.log" -ForegroundColor White
Write-Host "  Backend:  $scriptDir\backend.log" -ForegroundColor White
Write-Host "  Frontend: $scriptDir\frontend.log" -ForegroundColor White
Write-Host ""
Write-Host "Para ver os erros, abra os arquivos .log acima" -ForegroundColor Yellow
Write-Host ""
Write-Host "Pressione qualquer tecla para abrir o navegador..." -ForegroundColor Yellow
$null = $Host.UI.RawUI.ReadKey("NoEcho,IncludeKeyDown")

# Abre o navegador
Start-Process "http://localhost:3000"

Write-Host ""
Write-Host "Sistema rodando! Pressione Ctrl+C para sair deste monitor." -ForegroundColor Green
Write-Host ""

# Mantém o script rodando para monitorar os processos
try {
    while ($true) {
        Start-Sleep -Seconds 5
        
        # Verifica se os processos ainda estão rodando
        if ($backendProcess.HasExited) {
            Write-Host "AVISO: Backend foi encerrado!" -ForegroundColor Red
            break
        }
        if ($frontendProcess.HasExited) {
            Write-Host "AVISO: Frontend foi encerrado!" -ForegroundColor Red
            break
        }
    }
}
finally {
    Write-Host ""
    Write-Host "Encerrando monitor..." -ForegroundColor Yellow
}
