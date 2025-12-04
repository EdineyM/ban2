#!/bin/bash

# Script para parar todos os serviços do Event Manager (Linux/Mac)

echo "====================================="
echo "  Event Manager - Parando Sistema"
echo "====================================="
echo ""

# Cores para output
RED='\033[0;31m'
GREEN='\033[0;32m'
YELLOW='\033[1;33m'
GRAY='\033[0;37m'
NC='\033[0m' # No Color

SCRIPT_DIR="$( cd "$( dirname "${BASH_SOURCE[0]}" )" &> /dev/null && pwd )"

# Função para matar processos nas portas
kill_port() {
    PORT=$1
    SERVICE=$2
    
    echo -e "${YELLOW}Parando $SERVICE (porta $PORT)...${NC}"
    
    PID=$(lsof -ti:$PORT)
    if [ ! -z "$PID" ]; then
        echo -e "${GRAY}  Encerrando processo: PID $PID${NC}"
        kill -9 $PID 2>/dev/null
        echo -e "${GREEN}$SERVICE parado!${NC}"
    else
        echo -e "${GRAY}$SERVICE não estava rodando.${NC}"
    fi
}

# Para Frontend (porta 3000)
kill_port 3000 "Frontend (Next.js)"

# Para Backend (porta 8080)
kill_port 8080 "Backend (Spring Boot)"

# Para MongoDB
echo -e "${YELLOW}Parando MongoDB...${NC}"
if pgrep -x "mongod" > /dev/null; then
    pkill -9 mongod
    echo -e "${GREEN}MongoDB parado!${NC}"
else
    echo -e "${GRAY}MongoDB não estava rodando.${NC}"
fi

# Para processos salvos nos arquivos PID
if [ -f "$SCRIPT_DIR/.backend.pid" ]; then
    BACKEND_PID=$(cat "$SCRIPT_DIR/.backend.pid")
    if ps -p $BACKEND_PID > /dev/null 2>&1; then
        echo -e "${YELLOW}Parando processo backend (PID: $BACKEND_PID)...${NC}"
        kill -9 $BACKEND_PID 2>/dev/null
        echo -e "${GREEN}Backend parado!${NC}"
    fi
    rm "$SCRIPT_DIR/.backend.pid"
fi

if [ -f "$SCRIPT_DIR/.frontend.pid" ]; then
    FRONTEND_PID=$(cat "$SCRIPT_DIR/.frontend.pid")
    if ps -p $FRONTEND_PID > /dev/null 2>&1; then
        echo -e "${YELLOW}Parando processo frontend (PID: $FRONTEND_PID)...${NC}"
        kill -9 $FRONTEND_PID 2>/dev/null
        echo -e "${GREEN}Frontend parado!${NC}"
    fi
    rm "$SCRIPT_DIR/.frontend.pid"
fi

# Para processos Java relacionados ao Maven
echo -e "${YELLOW}Parando processos Java (Maven)...${NC}"
JAVA_PIDS=$(pgrep -f "maven")
if [ ! -z "$JAVA_PIDS" ]; then
    for PID in $JAVA_PIDS; do
        echo -e "${GRAY}  Encerrando processo Java: PID $PID${NC}"
        kill -9 $PID 2>/dev/null
    done
    echo -e "${GREEN}Processos Java parados!${NC}"
else
    echo -e "${GRAY}Nenhum processo Java rodando.${NC}"
fi

# Para processos Node.js
echo -e "${YELLOW}Parando processos Node.js...${NC}"
NODE_PIDS=$(pgrep -f "node.*next")
if [ ! -z "$NODE_PIDS" ]; then
    for PID in $NODE_PIDS; do
        echo -e "${GRAY}  Encerrando processo Node: PID $PID${NC}"
        kill -9 $PID 2>/dev/null
    done
    echo -e "${GREEN}Processos Node.js parados!${NC}"
else
    echo -e "${GRAY}Nenhum processo Node.js rodando.${NC}"
fi

echo ""
echo -e "${GREEN}=====================================${NC}"
echo -e "${GREEN}  Todos os serviços foram parados!${NC}"
echo -e "${GREEN}=====================================${NC}"
echo ""
