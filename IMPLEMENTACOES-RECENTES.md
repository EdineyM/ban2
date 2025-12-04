# Sistema de Gerenciamento de Eventos - Novas Funcionalidades

## 📋 Resumo das Implementações

### ✅ Autenticação Básica

#### Backend
1. **AuthController.java**
   - `POST /api/auth/register` - Registro de novos usuários (padrão: PARTICIPANT)
   - `POST /api/auth/login` - Login com email e senha
   - Validação de email duplicado
   - Remoção de senha nas respostas

2. **UserService.java**
   - Método `findByEmailAndPassword()` para autenticação
   - Método `existsByEmail()` para validação

#### Frontend
1. **Login** (`/login`)
   - Formulário de login com email e senha
   - Salva usuário no localStorage
   - Redirecionamento após login

2. **Registro** (`/register`)
   - Formulário completo de cadastro
   - Validação de senha (mínimo 6 caracteres)
   - Confirmação de senha
   - Campos: nome, email, CPF, telefone, senha

3. **AuthContext** (`/contexts/AuthContext.tsx`)
   - Gerenciamento de estado de autenticação
   - Funções: login, logout
   - Flags: isAuthenticated, isAdmin, isOrganizer

4. **Navigation Component**
   - Menu dinâmico baseado no papel do usuário
   - Exibe nome e papel do usuário logado
   - Botão de logout

---

### 🔒 Sistema de Autorização

#### Backend
1. **EventController.java**
   - `POST /api/events` - Apenas ADMIN pode criar eventos
   - Verifica header `User-Role`
   - Retorna 403 (Forbidden) para usuários não autorizados

2. **StandController.java**
   - `POST /api/stands` - Apenas ADMIN e ORGANIZER podem criar stands
   - Verifica header `User-Role`
   - Retorna 403 (Forbidden) para outros papéis

3. **Stand.java (Model)**
   - Campo `organizer` adicionado (@DBRef para User)
   - Permite vincular stand ao organizador responsável

#### Frontend
- Navigation adaptada para mostrar/ocultar menus conforme papel
- Proteção de rotas sensíveis (Users, Reports, Stands)

---

### 📊 Sistema de Leads (Captura via QR Code)

#### Backend
1. **Lead.java (Model)**
   - Campos: stand, participant, event, notes, status, capturedAt
   - Enum LeadStatus: NEW, CONTACTED, QUALIFIED, CONVERTED, LOST
   - Relacionamentos: Stand → múltiplos Leads, Participant pode estar em 0+ Leads

2. **LeadRepository.java**
   - `findByStand()` - Buscar leads de um stand
   - `findByParticipant()` - Buscar leads de um participante
   - `existsByStandAndParticipant()` - Prevenir duplicatas

3. **LeadService.java**
   - `captureLeadByQrCode()` - Capturar lead via QR code
   - Validação de registro válido
   - Prevenção de duplicatas
   - CRUD completo

4. **LeadController.java**
   - `GET /api/leads` - Listar todos os leads
   - `GET /api/leads/{id}` - Buscar lead específico
   - `GET /api/leads/stand/{standId}` - Leads de um stand
   - `POST /api/leads/capture` - Capturar lead via QR code
   - CRUD completo

---

### 🎯 Páginas do Frontend

#### 1. Eventos
- **Listagem** (`/events`) - ✅ Existente
- **Detalhes** (`/events/[id]`) - ✅ NOVA
  - Exibe informações completas do evento
  - Período, categoria, local, organizador
  - Botões de editar e excluir
- **Novo Evento** (`/events/new`) - ✅ NOVA
  - Apenas para ADMIN
  - Formulário completo com:
    - Nome, descrição
    - Data/hora início e fim
    - Status
    - Categoria, local, organizador

#### 2. Usuários
- **Listagem** (`/users`) - ✅ Existente (atualizado)
- **Novo Usuário** (`/users/new`) - ✅ NOVA
  - Apenas para ADMIN
  - Formulário com:
    - Nome, email, senha
    - CPF, telefone
    - Tipo de usuário (PARTICIPANT, SPEAKER, ORGANIZER, ADMIN)

#### 3. Inscrições
- **Listagem** (`/registrations`) - ✅ Verificada (sem erros aparentes)
  - Check-in via QR Code
  - Tabela com status e certificados

---

### 🌐 Configurações CORS

Todos os controllers foram atualizados para aceitar requisições de:
- `http://localhost:3000` (desenvolvimento local)
- `http://192.168.1.3:3000` (acesso via rede/mobile)

Controllers atualizados:
- ✅ EventController
- ✅ StandController
- ✅ LeadController
- ✅ AuthController
- ✅ UserController
- ✅ CategoryController
- ✅ LocationController
- ✅ RegistrationController

---

## 📝 Como Usar

### 1. Iniciar o Backend
```powershell
cd event-manager-backend
.\mvnw.cmd spring-boot:run
```
*(Certifique-se de que JAVA_HOME está configurado)*

### 2. Iniciar o Frontend
```powershell
cd event-manager-frontend
npm run dev
```

### 3. Acessar o Sistema
- Frontend: http://localhost:3000
- API: http://localhost:8080/api
- MongoDB: localhost:27017

### 4. Fluxo de Uso

#### Primeiro Acesso
1. Acesse `/register` e crie uma conta
2. Será criado com papel PARTICIPANT por padrão
3. Para ter acesso ADMIN, altere diretamente no MongoDB

#### Como ADMIN
1. Criar eventos em `/events/new`
2. Criar usuários em `/users/new`
3. Definir organizadores ao criar eventos
4. Acesso total a todas as funcionalidades

#### Como ORGANIZER
1. Criar stands em `/stands`
2. Visualizar relatórios
3. Capturar leads via QR code

#### Como PARTICIPANT
1. Visualizar eventos
2. Se inscrever em eventos
3. Avaliar eventos

---

## 🔐 Papéis e Permissões

| Recurso | ADMIN | ORGANIZER | PARTICIPANT | SPEAKER |
|---------|-------|-----------|-------------|---------|
| Criar Eventos | ✅ | ❌ | ❌ | ❌ |
| Criar Stands | ✅ | ✅ | ❌ | ❌ |
| Criar Usuários | ✅ | ❌ | ❌ | ❌ |
| Visualizar Relatórios | ✅ | ✅ | ❌ | ❌ |
| Capturar Leads | ✅ | ✅ | ❌ | ❌ |
| Se Inscrever em Eventos | ✅ | ✅ | ✅ | ✅ |
| Avaliar Eventos | ✅ | ✅ | ✅ | ✅ |

---

## 🔄 Endpoints da API

### Autenticação
- `POST /api/auth/register` - Criar conta
- `POST /api/auth/login` - Login

### Eventos
- `GET /api/events` - Listar eventos
- `GET /api/events/{id}` - Buscar evento
- `POST /api/events` - Criar evento (ADMIN only)
- `PUT /api/events/{id}` - Atualizar evento
- `DELETE /api/events/{id}` - Excluir evento

### Stands
- `GET /api/stands` - Listar stands
- `POST /api/stands` - Criar stand (ADMIN/ORGANIZER only)
- `PUT /api/stands/{id}` - Atualizar stand
- `DELETE /api/stands/{id}` - Excluir stand

### Leads
- `GET /api/leads` - Listar leads
- `GET /api/leads/{id}` - Buscar lead
- `GET /api/leads/stand/{standId}` - Leads de um stand
- `POST /api/leads/capture` - Capturar lead via QR code

### Usuários
- `GET /api/users` - Listar usuários
- `POST /api/users` - Criar usuário
- `GET /api/users/role/{role}` - Buscar por papel
- `DELETE /api/users/{id}` - Excluir usuário

---

## 🚀 Próximos Passos Sugeridos

### Backend
1. Implementar JWT para autenticação mais segura
2. Adicionar middleware de autorização global
3. Encriptar senhas (BCrypt)
4. Adicionar paginação nas listagens
5. Implementar cache (Redis)

### Frontend
1. Adicionar página de perfil de usuário
2. Criar interface de captura de leads para stands
3. Implementar formulário de avaliação de eventos
4. Adicionar página de edição de eventos
5. Melhorar tratamento de erros
6. Adicionar loading states

### Mobile
1. Implementar autenticação no app
2. Adicionar scanner de QR code
3. Criar tela de captura de leads
4. Adicionar avaliação de eventos

---

## 📦 Arquivos Criados/Modificados

### Backend (Modificados)
- EventController.java *(+autorização, +CORS)*
- StandController.java *(+autorização, +CORS)*
- Stand.java *(+organizer)*
- UserService.java *(+findByEmailAndPassword)*
- UserController.java *(+CORS)*
- CategoryController.java *(+CORS)*
- LocationController.java *(+CORS)*
- RegistrationController.java *(+CORS)*

### Backend (Criados)
- ✅ AuthController.java
- ✅ Lead.java
- ✅ LeadRepository.java
- ✅ LeadService.java
- ✅ LeadController.java

### Frontend (Criados)
- ✅ login/page.tsx
- ✅ register/page.tsx
- ✅ events/[id]/page.tsx
- ✅ events/new/page.tsx
- ✅ users/new/page.tsx
- ✅ contexts/AuthContext.tsx
- ✅ components/Navigation.tsx
- ✅ services/authService.ts

### Frontend (Modificados)
- layout.tsx *(+AuthProvider, +Navigation)*
- users/page.tsx *(+link para criar)*

---

## ⚠️ Observações Importantes

1. **Senha sem criptografia**: As senhas estão sendo salvas em texto plano. Para produção, implemente BCrypt.

2. **Autorização via header**: O sistema usa `User-Role` header para autorização. Idealmente, use JWT com claims.

3. **JAVA_HOME**: Configure a variável de ambiente JAVA_HOME para compilar o backend:
   ```powershell
   $env:JAVA_HOME = "C:\Program Files\Java\jdk-21"
   ```

4. **MongoDB**: Certifique-se de que o MongoDB está rodando na porta 27017.

5. **Lead System**: O sistema de leads já está implementado no backend. Falta criar a interface de captura no frontend.

6. **Evaluation System**: O modelo já existe no backend. Falta criar o formulário de avaliação no frontend.

---

## 🎉 Status Atual

✅ Autenticação básica completa (backend + frontend)  
✅ Autorização implementada (ADMIN e ORGANIZER)  
✅ Sistema de Leads completo (backend)  
✅ Páginas de detalhes e formulários criadas  
✅ CORS configurado para rede local  
✅ Navigation dinâmica baseada em papéis  
⏳ Interface de captura de leads (pendente)  
⏳ Formulário de avaliação (pendente)  
⏳ JWT/BCrypt (pendente)  

**Sistema pronto para testes!** 🚀
