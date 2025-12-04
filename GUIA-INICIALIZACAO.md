# 🚀 Guia Rápido de Inicialização

## Pré-requisitos
- ✅ Java 21 (JDK)
- ✅ Node.js 18+ e npm
- ✅ MongoDB 8.2 Community
- ✅ Android Studio (para mobile)

---

## 🎯 Iniciar o Sistema Completo

### 1. Configurar JAVA_HOME (PowerShell)
```powershell
# Verificar se Java está instalado
java -version

# Se não estiver, configure JAVA_HOME (ajuste o caminho se necessário)
$env:JAVA_HOME = "C:\Program Files\Java\jdk-21"

# Adicionar ao PATH
$env:PATH = "$env:JAVA_HOME\bin;$env:PATH"

# Verificar Maven Wrapper
cd C:\Users\edine\Repository\udesc\event-manager-backend
.\mvnw.cmd --version
```

### 2. Iniciar MongoDB
```powershell
# O MongoDB deve estar rodando na porta 27017
# Se instalado como serviço, ele já deve estar ativo
# Verificar se está rodando:
Get-Service -Name MongoDB

# Se não estiver ativo:
Start-Service MongoDB

# Ou iniciar manualmente:
mongod --dbpath "C:\data\db"
```

### 3. Iniciar Backend (Spring Boot)
```powershell
cd C:\Users\edine\Repository\udesc\event-manager-backend

# Compilar e iniciar
.\mvnw.cmd spring-boot:run

# OU usar script automatizado
..\start-all.ps1
```

**Backend estará disponível em:** `http://localhost:8080/api`

### 4. Iniciar Frontend (Next.js)
```powershell
# Em outro terminal PowerShell
cd C:\Users\edine\Repository\udesc\event-manager-frontend

# Instalar dependências (primeira vez)
npm install

# Iniciar servidor de desenvolvimento
npm run dev
```

**Frontend estará disponível em:** `http://localhost:3000`

### 5. Compilar Mobile (Android)
```powershell
cd C:\Users\edine\Repository\udesc\event-manager-mobile

# Compilar APK de debug
.\gradlew assembleDebug

# APK gerado em:
# app/build/outputs/apk/debug/app-debug.apk
```

---

## 🔑 Primeiro Acesso

### Criar Conta de Administrador

**Opção 1: Via API (Recomendado)**
```powershell
# Usar Invoke-RestMethod para criar admin via PowerShell
$body = @{
    name = "Admin"
    email = "admin@eventmanager.com"
    password = "admin123"
    cpf = "000.000.000-00"
    phone = "(00) 00000-0000"
    role = "ADMIN"
} | ConvertTo-Json

Invoke-RestMethod -Uri "http://localhost:8080/api/users" -Method Post -Body $body -ContentType "application/json"
```

**Opção 2: Via MongoDB Compass**
1. Conectar em `mongodb://localhost:27017`
2. Banco: `event_manager`
3. Collection: `users`
4. Insert Document:
```json
{
  "name": "Admin",
  "email": "admin@eventmanager.com",
  "password": "admin123",
  "cpf": "000.000.000-00",
  "phone": "(00) 00000-0000",
  "role": "ADMIN"
}
```

### Login no Sistema
1. Acesse http://localhost:3000/login
2. Email: `admin@eventmanager.com`
3. Senha: `admin123`

---

## 📱 Testar no Mobile/Rede

### Descobrir seu IP local
```powershell
# PowerShell
Get-NetIPAddress -AddressFamily IPv4 | Where-Object {$_.InterfaceAlias -like "*Wi-Fi*" -or $_.InterfaceAlias -like "*Ethernet*"}

# Exemplo de saída: 192.168.1.3
```

### Acessar de outro dispositivo
- **Frontend:** `http://192.168.1.3:3000`
- **API:** `http://192.168.1.3:8080/api`

*(O IP já está configurado no CORS)*

---

## 🛑 Parar o Sistema

### Backend
```powershell
# No terminal onde o backend está rodando, pressione:
Ctrl + C

# OU usar script
..\stop-all.ps1
```

### Frontend
```powershell
# No terminal onde o frontend está rodando, pressione:
Ctrl + C
```

### MongoDB
```powershell
# Se iniciado como serviço:
Stop-Service MongoDB

# Se iniciado manualmente:
# Pressionar Ctrl + C no terminal
```

---

## 🔍 Verificar se está funcionando

### Backend
```powershell
# Testar endpoint de saúde
Invoke-RestMethod -Uri "http://localhost:8080/api/events" -Method Get
```

### Frontend
- Abrir navegador em http://localhost:3000
- Deve mostrar a página inicial do sistema

### MongoDB
```powershell
# Conectar via mongosh
mongosh

# Verificar banco de dados
use event_manager
show collections
```

---

## ⚡ Scripts Automatizados

### Iniciar tudo de uma vez
```powershell
cd C:\Users\edine\Repository\udesc
.\start-all.ps1
```

### Parar tudo
```powershell
cd C:\Users\edine\Repository\udesc
.\stop-all.ps1
```

---

## 🐛 Resolução de Problemas

### Backend não inicia
```powershell
# Verificar JAVA_HOME
echo $env:JAVA_HOME

# Deve mostrar algo como: C:\Program Files\Java\jdk-21

# Se estiver vazio, configure:
$env:JAVA_HOME = "C:\Program Files\Java\jdk-21"
```

### MongoDB não conecta
```powershell
# Verificar se está rodando
Get-Service -Name MongoDB

# Verificar porta
netstat -ano | findstr :27017

# Deve mostrar algo como:
# TCP    0.0.0.0:27017    0.0.0.0:0    LISTENING    1234
```

### Frontend - Erro de CORS
- Verifique se o backend está rodando
- Verifique se a URL da API está correta nos services
- Verifique se o CORS está configurado para seu IP

### Porta já em uso
```powershell
# Verificar o que está usando a porta 8080
netstat -ano | findstr :8080

# Matar processo (substitua PID pelo número mostrado)
taskkill /PID <número> /F

# Verificar porta 3000
netstat -ano | findstr :3000
```

---

## 📚 Endpoints Principais

### Autenticação
- `POST /api/auth/register` - Criar conta
- `POST /api/auth/login` - Login

### Eventos
- `GET /api/events` - Listar
- `POST /api/events` - Criar (ADMIN)
- `GET /api/events/{id}` - Detalhes

### Usuários
- `GET /api/users` - Listar
- `POST /api/users` - Criar
- `GET /api/users/role/{role}` - Por papel

### Stands
- `GET /api/stands` - Listar
- `POST /api/stands` - Criar (ADMIN/ORGANIZER)

### Leads
- `GET /api/leads` - Listar
- `POST /api/leads/capture` - Capturar via QR

### Relatórios
- `GET /api/reports/events-by-category`
- `GET /api/reports/registrations-by-event`
- `GET /api/reports/users-by-role`
- `GET /api/reports/evaluation-stats`

---

## 🎯 Fluxo de Teste Rápido

1. ✅ Iniciar MongoDB
2. ✅ Iniciar Backend
3. ✅ Criar usuário ADMIN via API
4. ✅ Iniciar Frontend
5. ✅ Fazer login
6. ✅ Criar evento (ADMIN)
7. ✅ Criar stand (ADMIN/ORGANIZER)
8. ✅ Criar usuário participante
9. ✅ Fazer inscrição
10. ✅ Visualizar relatórios

---

## 💡 Dicas

- **Hot Reload**: Frontend e Backend suportam hot reload durante desenvolvimento
- **Logs**: Backend mostra logs detalhados no console
- **Erros**: Verificar console do navegador (F12) para erros do frontend
- **API**: Usar Postman ou Thunder Client para testar endpoints
- **MongoDB**: Usar MongoDB Compass para visualizar dados

---

## 📞 Estrutura de Pastas

```
udesc/
├── event-manager-backend/      # Spring Boot + MongoDB
├── event-manager-frontend/     # Next.js + React
├── event-manager-mobile/       # Kotlin + Jetpack Compose
├── start-all.ps1              # Script para iniciar tudo
├── stop-all.ps1               # Script para parar tudo
└── GUIA-INICIALIZACAO.md      # Este arquivo
```

---

## ✅ Checklist de Inicialização

- [ ] Java 21 instalado
- [ ] JAVA_HOME configurado
- [ ] Node.js instalado
- [ ] MongoDB rodando
- [ ] Backend iniciado (porta 8080)
- [ ] Frontend iniciado (porta 3000)
- [ ] Usuário ADMIN criado
- [ ] Login realizado com sucesso

**Pronto! Sistema funcionando!** 🎉
