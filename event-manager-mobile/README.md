# 📱 Event Manager - Aplicativo Android

Aplicativo móvel Android desenvolvido em **Kotlin** com **Jetpack Compose** para gerenciamento de eventos.

## 🎯 Funcionalidades

✅ **Listagem de Eventos** - Visualize todos os eventos disponíveis  
✅ **Detalhes do Evento** - Informações completas, programação e localização  
✅ **Inscrição em Eventos** - Registre-se em eventos de interesse  
✅ **QR Code** - Acesso via QR Code para check-in  
✅ **Minhas Inscrições** - Acompanhe seus eventos registrados  
✅ **Scanner QR** - Leia QR Codes para check-in rápido  

---

## 🛠️ Tecnologias Utilizadas

### Core
- **Kotlin** - Linguagem de programação
- **Jetpack Compose** - UI moderna e declarativa
- **Material 3** - Design System

### Arquitetura
- **MVVM** (Model-View-ViewModel)
- **Clean Architecture**
- **Hilt** - Injeção de Dependências
- **Coroutines** - Programação assíncrona
- **Flow** - Streams reativos

### Networking
- **Retrofit** - Cliente HTTP
- **OkHttp** - Logging e interceptação
- **Gson** - Serialização JSON

### Bibliotecas
- **Coil** - Carregamento de imagens
- **ML Kit** - Scanner de QR Code
- **CameraX** - API de câmera
- **Navigation Compose** - Navegação entre telas

---

## 📋 Pré-requisitos

- **Android Studio** Hedgehog (2023.1.1) ou superior
- **JDK 17**
- **Android SDK** (API 24+)
- **Emulador Android** ou dispositivo físico
- **Backend rodando** em `http://localhost:8080`

---

## 🚀 Como Executar

### 1. **Clone o Repositório**

```bash
cd event-manager-mobile
```

### 2. **Abra no Android Studio**

- File → Open → Selecione a pasta `event-manager-mobile`
- Aguarde o Gradle Sync

### 3. **Configure a URL da API**

No arquivo `app/build.gradle.kts`, a URL da API está configurada como:

```kotlin
buildConfigField("String", "API_BASE_URL", "\"http://10.0.2.2:8080/api/\"")
```

**Nota:** 
- `10.0.2.2` é o endereço localhost do emulador Android
- Para dispositivo físico, use o IP da sua máquina: `http://192.168.X.X:8080/api/`

### 4. **Execute o Backend**

Certifique-se de que o backend Spring Boot está rodando:

```bash
cd event-manager-backend
mvn spring-boot:run
```

### 5. **Execute o App**

- Selecione um emulador ou dispositivo conectado
- Clique em **Run** (▶️) no Android Studio
- Ou pressione `Shift + F10`

---

## 📱 Estrutura do Projeto

```
app/src/main/java/com/udesc/eventmanager/
├── data/
│   ├── model/              # Modelos de dados
│   ├── remote/             # API Retrofit
│   └── repository/         # Repositórios
├── di/                     # Hilt - Injeção de Dependências
├── presentation/
│   ├── events/             # Tela de listagem
│   ├── event_detail/       # Tela de detalhes
│   └── navigation/         # Navegação
├── ui/
│   └── theme/              # Tema e cores
├── EventManagerApp.kt      # Application class
└── MainActivity.kt         # Activity principal
```

---

## 🎨 Telas Implementadas

### 1. **Listagem de Eventos**
- Cards com imagem, nome, categoria e localização
- Pull-to-refresh
- Estado de loading e erro

### 2. **Detalhes do Evento**
- Imagem em destaque
- Informações completas
- Programação do evento
- Botão de inscrição

### 3. **Minhas Inscrições** (Em desenvolvimento)
- Lista de eventos inscritos
- QR Code para check-in
- Status da inscrição

### 4. **Scanner QR** (Em desenvolvimento)
- Câmera para ler QR Codes
- Check-in automático

---

## 🔧 Configuração Avançada

### Alterar URL da API para Dispositivo Físico

1. Descubra o IP da sua máquina:
```bash
ipconfig  # Windows
ifconfig  # Linux/Mac
```

2. Edite `app/build.gradle.kts`:
```kotlin
buildConfigField("String", "API_BASE_URL", "\"http://SEU_IP:8080/api/\"")
```

3. Sincronize o Gradle e execute novamente

### Permissões

O app requer as seguintes permissões (já configuradas no `AndroidManifest.xml`):

- `INTERNET` - Comunicação com a API
- `CAMERA` - Scanner de QR Code
- `ACCESS_NETWORK_STATE` - Verificar conexão

---

## 📦 Build e APK

### Gerar APK de Debug

```bash
./gradlew assembleDebug
```

APK gerado em: `app/build/outputs/apk/debug/app-debug.apk`

### Gerar APK de Release

1. Configure o keystore em `app/build.gradle.kts`
2. Execute:
```bash
./gradlew assembleRelease
```

---

## 🧪 Testes

### Executar Testes Unitários

```bash
./gradlew test
```

### Executar Testes de UI

```bash
./gradlew connectedAndroidTest
```

---

## 🐛 Troubleshooting

### Erro de Conexão com API

**Problema:** `java.net.ConnectException: Failed to connect to /10.0.2.2:8080`

**Solução:**
1. Verifique se o backend está rodando
2. Confirme a URL correta (10.0.2.2 para emulador)
3. Para dispositivo físico, use o IP da máquina

### Gradle Sync Failed

**Solução:**
1. File → Invalidate Caches / Restart
2. Atualize o Gradle Wrapper: `./gradlew wrapper --gradle-version 8.2`

### Erro de Compilação Kotlin

**Solução:**
1. Tools → Kotlin → Configure Kotlin Plugin Updates
2. Atualize para a versão mais recente

---

## 📚 Documentação Adicional

- [Jetpack Compose](https://developer.android.com/jetpack/compose)
- [Hilt Dependency Injection](https://developer.android.com/training/dependency-injection/hilt-android)
- [Retrofit](https://square.github.io/retrofit/)
- [Material 3](https://m3.material.io/)

---

## 👥 Equipe

- **Backend**: Spring Boot + MongoDB
- **Frontend Web**: Next.js + TypeScript
- **Mobile**: Kotlin + Jetpack Compose

---

## 📝 Licença

Este projeto foi desenvolvido para fins acadêmicos - UDESC

---

**Desenvolvido com ❤️ usando Kotlin e Jetpack Compose**
