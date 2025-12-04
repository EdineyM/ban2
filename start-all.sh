#!/bin/bash

# Script para iniciar todo o projeto Event Manager (Linux/Mac)
# Executa MongoDB, Backend e Frontend simultaneamente

echo "====================================="
echo "  Event Manager - Iniciando Sistema"
echo "====================================="
echo ""

# Cores para output
RED='\033[0;31m'
GREEN='\033[0;32m'
YELLOW='\033[1;33m'
BLUE='\033[0;34m'
CYAN='\033[0;36m'
NC='\033[0m' # No Color

# Verifica se MongoDB está instalado
echo -e "${YELLOW}[1/4] Verificando MongoDB...${NC}"
if ! command -v mongod &> /dev/null; then
    echo -e "${RED}ERRO: MongoDB não encontrado!${NC}"
    echo -e "${RED}Instale o MongoDB: https://www.mongodb.com/try/download/community${NC}"
    exit 1
fi
echo -e "${GREEN}MongoDB encontrado!${NC}"

# Verifica se Java está instalado
echo -e "${YELLOW}[2/4] Verificando Java...${NC}"
if ! command -v java &> /dev/null; then
    echo -e "${RED}ERRO: Java não encontrado!${NC}"
    echo -e "${RED}Instale o Java 21: https://adoptium.net/${NC}"
    exit 1
fi
JAVA_VERSION=$(java -version 2>&1 | grep version | awk '{print $3}')
echo -e "${GREEN}Java encontrado: $JAVA_VERSION${NC}"

# Verifica se Node.js está instalado
echo -e "${YELLOW}[3/4] Verificando Node.js...${NC}"
if ! command -v node &> /dev/null; then
    echo -e "${RED}ERRO: Node.js não encontrado!${NC}"
    echo -e "${RED}Instale o Node.js: https://nodejs.org/${NC}"
    exit 1
fi
NODE_VERSION=$(node --version)
echo -e "${GREEN}Node.js encontrado: $NODE_VERSION${NC}"

# Verifica se Maven está instalado
echo -e "${YELLOW}[4/4] Verificando Maven...${NC}"
if ! command -v mvn &> /dev/null; then
    echo -e "${RED}ERRO: Maven não encontrado!${NC}"
    echo -e "${RED}Instale o Maven: https://maven.apache.org/download.cgi${NC}"
    exit 1
fi
MVN_VERSION=$(mvn --version | grep "Apache Maven" | awk '{print $3}')
echo -e "${GREEN}Maven encontrado: $MVN_VERSION${NC}"

echo ""
echo -e "${CYAN}=====================================${NC}"
echo -e "${GREEN}  Todas as dependências OK!${NC}"
echo -e "${CYAN}=====================================${NC}"
echo ""

# Pergunta se deseja inicializar o banco de dados
echo -e "${YELLOW}Deseja inicializar o banco de dados com dados de exemplo?${NC}"
echo -e "${YELLOW}(Digite 's' para SIM ou 'n' para NÃO)${NC}"
read -p "Sua escolha: " INIT_DB

# Define diretórios
SCRIPT_DIR="$( cd "$( dirname "${BASH_SOURCE[0]}" )" &> /dev/null && pwd )"
BACKEND_DIR="$SCRIPT_DIR/event-manager-backend"
FRONTEND_DIR="$SCRIPT_DIR/event-manager-frontend"
MONGO_INIT_SCRIPT="$SCRIPT_DIR/mongodb-init.js"

# Verifica se os diretórios existem
if [ ! -d "$BACKEND_DIR" ]; then
    echo -e "${RED}ERRO: Diretório backend não encontrado: $BACKEND_DIR${NC}"
    exit 1
fi

if [ ! -d "$FRONTEND_DIR" ]; then
    echo -e "${RED}ERRO: Diretório frontend não encontrado: $FRONTEND_DIR${NC}"
    exit 1
fi

echo ""
echo -e "${CYAN}=====================================${NC}"
echo -e "${CYAN}  Iniciando Serviços...${NC}"
echo -e "${CYAN}=====================================${NC}"
echo ""

# Função para matar processos nas portas
kill_port() {
    PORT=$1
    SERVICE=$2
    
    PID=$(lsof -ti:$PORT)
    if [ ! -z "$PID" ]; then
        echo -e "${YELLOW}Encerrando processo na porta $PORT ($SERVICE)...${NC}"
        kill -9 $PID 2>/dev/null
        echo -e "${GREEN}Processo encerrado!${NC}"
    fi
}

# Libera as portas se estiverem em uso
echo -e "${YELLOW}Verificando portas...${NC}"
kill_port 27017 "MongoDB"
kill_port 8080 "Backend"
kill_port 3000 "Frontend"
sleep 2

# Cria diretório para dados do MongoDB se não existir
MONGO_DATA_DIR="$SCRIPT_DIR/mongodb-data"
if [ ! -d "$MONGO_DATA_DIR" ]; then
    mkdir -p "$MONGO_DATA_DIR"
fi

# Inicia MongoDB
echo ""
echo -e "${CYAN}[1/3] Iniciando MongoDB na porta 27017...${NC}"
mongod --dbpath "$MONGO_DATA_DIR" --logpath "$SCRIPT_DIR/mongodb.log" --fork
if [ $? -eq 0 ]; then
    echo -e "${GREEN}MongoDB iniciado!${NC}"
    sleep 3
else
    echo -e "${RED}ERRO: Falha ao iniciar MongoDB!${NC}"
    exit 1
fi

# Inicializa o banco de dados se solicitado
if [ "$INIT_DB" = "s" ] || [ "$INIT_DB" = "S" ]; then
    if [ -f "$MONGO_INIT_SCRIPT" ]; then
        echo ""
        echo -e "${CYAN}Inicializando banco de dados...${NC}"
        mongosh < "$MONGO_INIT_SCRIPT"
        echo -e "${GREEN}Banco de dados inicializado com sucesso!${NC}"
    else
        echo -e "${YELLOW}AVISO: Script mongodb-init.js não encontrado em: $MONGO_INIT_SCRIPT${NC}"
    fi
fi

# Inicia Backend (Spring Boot)
echo ""
echo -e "${CYAN}[2/3] Iniciando Backend (Spring Boot) na porta 8080...${NC}"
echo -e "${YELLOW}Aguarde, o Maven está baixando dependências e compilando...${NC}"

cd "$BACKEND_DIR"
mvn spring-boot:run > "$SCRIPT_DIR/backend.log" 2>&1 &
BACKEND_PID=$!
echo -e "${GREEN}Backend iniciado (PID: $BACKEND_PID)${NC}"
echo -e "${YELLOW}Aguardando startup do Spring Boot...${NC}"
sleep 15

# Verifica se precisa instalar dependências do frontend
if [ ! -d "$FRONTEND_DIR/node_modules" ]; then
    echo ""
    echo -e "${CYAN}Instalando dependências do frontend...${NC}"
    cd "$FRONTEND_DIR"
    npm install
    if [ $? -ne 0 ]; then
        echo -e "${RED}ERRO: Falha ao instalar dependências do frontend!${NC}"
        exit 1
    fi
    echo -e "${GREEN}Dependências instaladas com sucesso!${NC}"
fi

# Inicia Frontend (Next.js)
echo ""
echo -e "${CYAN}[3/3] Iniciando Frontend (Next.js) na porta 3000...${NC}"
cd "$FRONTEND_DIR"
npm run dev > "$SCRIPT_DIR/frontend.log" 2>&1 &
FRONTEND_PID=$!
echo -e "${GREEN}Frontend iniciado (PID: $FRONTEND_PID)${NC}"

# Salva os PIDs para poder parar depois
echo "$BACKEND_PID" > "$SCRIPT_DIR/.backend.pid"
echo "$FRONTEND_PID" > "$SCRIPT_DIR/.frontend.pid"

echo ""
echo -e "${GREEN}=====================================${NC}"
echo -e "${GREEN}  SISTEMA INICIADO COM SUCESSO!${NC}"
echo -e "${GREEN}=====================================${NC}"
echo ""
echo -e "${CYAN}Acesse a aplicação em:${NC}"
echo -e "  Frontend: ${NC}http://localhost:3000"
echo -e "  Backend:  ${NC}http://localhost:8080/api"
echo -e "  MongoDB:  ${NC}mongodb://localhost:27017"
echo ""
echo -e "${YELLOW}Para encerrar o sistema:${NC}"
echo -e "  Execute: ${NC}./stop-all.sh"
echo ""
echo -e "${CYAN}Logs:${NC}"
echo -e "  MongoDB:  ${NC}tail -f $SCRIPT_DIR/mongodb.log"
echo -e "  Backend:  ${NC}tail -f $SCRIPT_DIR/backend.log"
echo -e "  Frontend: ${NC}tail -f $SCRIPT_DIR/frontend.log"
echo ""
echo -e "${GREEN}Sistema rodando! Use ./stop-all.sh para parar todos os serviços.${NC}"
echo ""

# Abre o navegador (se possível)
if command -v xdg-open &> /dev/null; then
    sleep 5
    xdg-open http://localhost:3000 &
elif command -v open &> /dev/null; then
    sleep 5
    open http://localhost:3000 &
fi
