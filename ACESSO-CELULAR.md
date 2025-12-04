# 📱 Configuração para Acesso via Celular

## ✅ Configurações Aplicadas

**IP Local da Máquina:** `192.168.1.3`

### Backend (Spring Boot)
- CORS configurado para aceitar requisições de `http://192.168.1.3:3000`
- API rodando em: `http://192.168.1.3:8080/api`

### Frontend Web (Next.js)
- Acesse pelo celular: `http://192.168.1.3:3000`

### Mobile Android
- URL da API configurada: `http://192.168.1.3:8080/api/`
- Sincronize o Gradle após a alteração

---

## 📋 Passo a Passo

### 1. **Certifique-se que o Backend está Rodando**

```powershell
cd event-manager-backend
mvn spring-boot:run
```

Ou use o script de inicialização:
```powershell
.\start-all.ps1
```

### 2. **Configure o Firewall do Windows**

O Windows pode bloquear conexões externas. Execute como **Administrador**:

```powershell
# Porta do Backend (8080)
New-NetFirewallRule -DisplayName "Event Manager Backend" -Direction Inbound -Protocol TCP -LocalPort 8080 -Action Allow

# Porta do Frontend (3000)
New-NetFirewallRule -DisplayName "Event Manager Frontend" -Direction Inbound -Protocol TCP -LocalPort 3000 -Action Allow

# Porta do MongoDB (27017) - Opcional, apenas se precisar acesso direto
New-NetFirewallRule -DisplayName "Event Manager MongoDB" -Direction Inbound -Protocol TCP -LocalPort 27017 -Action Allow
```

### 3. **Conecte o Celular na Mesma Rede Wi-Fi**

- Seu celular precisa estar conectado na **mesma rede Wi-Fi** que o computador
- Verifique se ambos estão na rede: `192.168.1.x`

### 4. **Acesse do Celular**

#### **Frontend Web (Navegador)**
```
http://192.168.1.3:3000
```

#### **API Backend (Teste)**
```
http://192.168.1.3:8080/api/events
```

---

## 🤖 Android App - Configuração

### Opção 1: Recompilar o App (Recomendado)

A URL da API já foi alterada no `build.gradle.kts`. Agora:

1. Abra o projeto no **Android Studio**
2. Clique em **Sync Now** (ícone de elefante)
3. Execute o app no celular via USB: **Run** (▶️)

### Opção 2: Instalar APK Diretamente

Gere o APK e instale no celular:

```bash
cd event-manager-mobile
./gradlew assembleDebug
```

APK gerado em: `app/build/outputs/apk/debug/app-debug.apk`

Transfira via:
- USB
- Email
- WhatsApp
- Google Drive

**Ative "Fontes Desconhecidas"** no Android para instalar.

---

## 🧪 Testando a Conexão

### 1. **Teste a API do Navegador do Celular**

Abra o Chrome no celular e acesse:
```
http://192.168.1.3:8080/api/events
```

Deve retornar JSON com a lista de eventos.

### 2. **Teste o Frontend Web**

```
http://192.168.1.3:3000
```

### 3. **Teste o App Mobile**

Execute o app e verifique se os eventos são carregados.

---

## ❗ Troubleshooting

### Problema 1: "Não consegue conectar"

**Solução:**
```powershell
# Verifique se o backend está rodando
netstat -an | Select-String "8080"

# Deve mostrar: TCP 0.0.0.0:8080 LISTENING
```

### Problema 2: "Firewall bloqueando"

**Solução:**
- Vá em **Configurações do Windows Firewall**
- **Permitir um aplicativo através do firewall**
- Encontre "Java(TM) Platform SE Binary" e **permita em Redes Privadas**

### Problema 3: "IP mudou"

Se o IP da máquina mudar:

1. Descubra o novo IP:
```powershell
ipconfig | Select-String "IPv4"
```

2. Atualize os arquivos:
- `application.properties` (backend)
- `build.gradle.kts` (mobile)

3. Reinicie os serviços

### Problema 4: "App não conecta"

**Verifique:**
1. Celular e PC na mesma rede Wi-Fi
2. Backend rodando em `http://192.168.1.3:8080`
3. Firewall permite conexões na porta 8080
4. URL correta no `build.gradle.kts` e Gradle Sync executado

---

## 🔒 Configuração de Rede Alternativa

Se sua rede tiver **Isolamento AP** (comum em redes públicas), os dispositivos não conseguem se comunicar.

**Soluções:**

### Opção A: Hotspot do Celular
1. Ative o **Hotspot** no celular
2. Conecte o PC no hotspot do celular
3. Use o IP do hotspot (geralmente `192.168.43.1`)

### Opção B: Ngrok (Túnel Público)

Exponha o backend na internet temporariamente:

```bash
# Instale o ngrok
choco install ngrok

# Execute
ngrok http 8080
```

Copie a URL gerada (ex: `https://abc123.ngrok.io`) e use no mobile:
```kotlin
buildConfigField("String", "API_BASE_URL", "\"https://abc123.ngrok.io/api/\"")
```

---

## 📝 Resumo das URLs

| Serviço | URL Local | URL Celular |
|---------|-----------|-------------|
| Backend API | http://localhost:8080/api | http://192.168.1.3:8080/api |
| Frontend Web | http://localhost:3000 | http://192.168.1.3:3000 |
| MongoDB | mongodb://localhost:27017 | mongodb://192.168.1.3:27017 |

---

## ✅ Checklist

- [ ] Backend rodando em 192.168.1.3:8080
- [ ] Frontend rodando em 192.168.1.3:3000
- [ ] Firewall configurado (portas 8080 e 3000)
- [ ] Celular na mesma rede Wi-Fi
- [ ] URL atualizada no `build.gradle.kts`
- [ ] Gradle Sync executado no Android Studio
- [ ] App instalado no celular
- [ ] Teste da API pelo navegador do celular funcionando

---

**Pronto! Seu celular agora pode acessar o sistema! 🎉**
