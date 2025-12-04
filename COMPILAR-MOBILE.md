# 🔧 Como Compilar o App Mobile Android

## ✅ Pré-requisitos Configurados

- ✅ Gradle 9.1.0 instalado
- ✅ Gradle Wrapper criado (gradlew.bat)
- ✅ Android SDK configurado
- ✅ AndroidX habilitado
- ✅ Java 21 com correções para KAPT/Hilt

---

## 📱 Compilar o APK

### Opção 1: Via Linha de Comando

Abra um **novo terminal PowerShell** (importante: novo terminal) e execute:

```powershell
cd C:\Users\edine\Repository\udesc\event-manager-mobile
.\gradlew.bat clean assembleDebug
```

O APK será gerado em:
```
app\build\outputs\apk\debug\app-debug.apk
```

### Opção 2: Via Android Studio (Recomendado)

1. **Abra o Android Studio**
2. **File → Open** → Selecione a pasta `event-manager-mobile`
3. Aguarde o **Gradle Sync** completar
4. Na barra superior, clique em **Build → Build Bundle(s) / APK(s) → Build APK(s)**
5. Aguarde a compilação
6. Clique em **locate** para abrir a pasta do APK

---

## 📲 Instalar no Celular

### Método 1: Via USB (Mais Fácil)

1. **Ative a Depuração USB** no celular:
   - Configurações → Sobre o telefone → Toque 7x em "Número da versão"
   - Volte → Opções do desenvolvedor → Ative "Depuração USB"

2. **Conecte o celular via USB** no computador

3. **Execute no Android Studio**:
   - Selecione seu celular no dropdown (ao lado do botão Run)
   - Clique em **Run** (▶️)
   - Ou execute: `.\gradlew.bat installDebug`

### Método 2: Transferir APK Manualmente

1. **Localize o APK** em:
   ```
   event-manager-mobile\app\build\outputs\apk\debug\app-debug.apk
   ```

2. **Transfira** para o celular via:
   - USB (copie para pasta Downloads)
   - Email (envie para si mesmo)
   - WhatsApp
   - Google Drive / Dropbox

3. **No celular**:
   - Abra o arquivo APK
   - Permita **"Instalar de fontes desconhecidas"**
   - Instale o app

---

## 🌐 Configuração de Rede

### O app está configurado para:
```kotlin
API_BASE_URL = "http://192.168.1.3:8080/api/"
```

### ⚠️ Importante:

1. **Celular e PC na mesma rede Wi-Fi**
2. **Backend rodando** em `http://192.168.1.3:8080`
3. **Firewall configurado** para permitir porta 8080

### Teste a Conexão:

Abra o **navegador do celular** e acesse:
```
http://192.168.1.3:8080/api/events
```

Se retornar JSON com eventos, está tudo certo! ✅

---

## 🐛 Problemas Comuns

### 1. Erro "SDK location not found"

**Solução:** O arquivo `local.properties` já foi criado com:
```
sdk.dir=C\:\\Users\\edine\\AppData\\Local\\Android\\Sdk
```

Se ainda der erro, verifique se o caminho está correto.

### 2. Erro com KAPT/Hilt (IllegalAccessError)

**Solução:** O `gradle.properties` já foi atualizado com os `--add-opens` necessários para Java 21.

Se ainda der erro, tente:
```powershell
.\gradlew.bat clean
.\gradlew.bat assembleDebug
```

### 3. Erro "gradlew.bat not recognized"

**Solução:** Abra um **novo terminal PowerShell** e navegue até a pasta:
```powershell
cd C:\Users\edine\Repository\udesc\event-manager-mobile
.\gradlew.bat --version
```

### 4. App não conecta na API

**Checklist:**
- [ ] Backend rodando? (`.\start-all.ps1`)
- [ ] Firewall aberto para porta 8080?
- [ ] Celular na mesma rede Wi-Fi?
- [ ] Consegue acessar `http://192.168.1.3:8080/api/events` no navegador do celular?

---

## 📊 Estrutura do Projeto Mobile

```
event-manager-mobile/
├── app/
│   ├── src/main/
│   │   ├── java/com/udesc/eventmanager/
│   │   │   ├── data/
│   │   │   │   ├── model/         # Modelos (Event, User, etc)
│   │   │   │   ├── remote/        # API Retrofit
│   │   │   │   └── repository/    # Repositórios
│   │   │   ├── di/                # Hilt - Injeção de dependências
│   │   │   ├── presentation/
│   │   │   │   ├── events/        # Tela de listagem
│   │   │   │   ├── event_detail/  # Tela de detalhes
│   │   │   │   └── navigation/    # Navegação
│   │   │   ├── ui/theme/          # Tema Material3
│   │   │   ├── EventManagerApp.kt # Application
│   │   │   └── MainActivity.kt    # Activity principal
│   │   ├── res/                   # Recursos
│   │   └── AndroidManifest.xml
│   └── build.gradle.kts
├── gradle/
│   └── wrapper/
│       ├── gradle-wrapper.jar
│       └── gradle-wrapper.properties
├── gradlew.bat                    # Gradle Wrapper (Windows)
├── gradle.properties              # Configurações do Gradle
├── local.properties               # SDK do Android
└── settings.gradle.kts

```

---

## ✅ Próximos Passos

1. **Abra um novo terminal PowerShell**
2. **Compile o APK**:
   ```powershell
   cd C:\Users\edine\Repository\udesc\event-manager-mobile
   .\gradlew.bat assembleDebug
   ```
3. **Aguarde** a compilação (pode demorar 2-5 minutos na primeira vez)
4. **Instale** o APK no celular
5. **Teste** o app conectando na API

---

## 📝 Comandos Úteis

```powershell
# Ver versão do Gradle
.\gradlew.bat --version

# Limpar build anterior
.\gradlew.bat clean

# Compilar APK debug
.\gradlew.bat assembleDebug

# Compilar APK release (otimizado)
.\gradlew.bat assembleRelease

# Instalar no celular via USB
.\gradlew.bat installDebug

# Listar tasks disponíveis
.\gradlew.bat tasks
```

---

**Dica:** Se tiver qualquer problema, use o **Android Studio** - ele resolve automaticamente a maioria dos erros! 🚀
