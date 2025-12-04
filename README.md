# Sistema de Gerenciamento de Eventos

Sistema completo de gerenciamento de eventos desenvolvido com React (Next.js), Java (Spring Boot) e MongoDB.

## 🚀 Tecnologias

### Backend
- **Java 21**
- **Spring Boot 3.2.0**
- **MongoDB 8.2**
- **Spring Data MongoDB**
- **Lombok**
- **Maven**

### Frontend
- **Next.js 14**
- **React 18**
- **TypeScript 5**
- **Tailwind CSS**
- **Axios**

### Mobile
- **Kotlin 1.9.20**
- **Jetpack Compose**
- **Android SDK**

## 🎯 Domínio: Gerenciador de Eventos

O sistema permite gerenciar todos os aspectos de eventos, incluindo:

- ✅ Criação e gestão de eventos
- ✅ Cadastro de participantes, organizadores e palestrantes
- ✅ Sistema de inscrições com QR Code
- ✅ Check-in de participantes
- ✅ Gestão de stands e captura de leads
- ✅ Emissão de certificados
- ✅ Sistema de avaliação pós-evento
- ✅ Relatórios analíticos

## 📊 Entidades do Sistema

### Entidades Principais (CRUD Completo):

1. **User** (Usuários)
   - Admin, Organizador, Participante, Palestrante
   - Dados: nome, email, telefone, CPF, papel, organização, biografia

2. **Event** (Eventos)
   - Dados: nome, descrição, data, local, categoria, organizador, capacidade, status

3. **Category** (Categorias)
   - Dados: nome, descrição, ícone

4. **Location** (Locais)
   - Dados: nome, endereço, cidade, estado, CEP, capacidade, coordenadas

5. **Ticket** (Ingressos)
   - Dados: tipo, preço, quantidade, evento relacionado

6. **Schedule** (Programação)
   - Dados: título, descrição, horário, palestrante, sala, tipo

7. **Stand** (Stands/Expositores)
   - Dados: empresa, descrição, contato, número do stand, categoria

### Relacionamentos (Processos de Negócio):

8. **Registration** (Inscrições)
   - Relaciona: Evento + Participante + Ticket
   - Funcionalidades: inscrição, check-in, certificado, QR Code

9. **Lead** (Leads de Stands)
   - Relaciona: Stand + Participante + Evento
   - Funcionalidade: captura via QR Code do participante

10. **Evaluation** (Avaliações)
    - Relaciona: Evento + Participante
    - Dados: nota geral, notas específicas, comentário

## 🔄 Processos de Negócio Implementados

1. **Inscrição em Evento**
   - Endpoint: `POST /api/registrations/register`
   - Gera QR Code único para o participante

2. **Check-in de Participante**
   - Endpoint: `POST /api/registrations/checkin`
   - Valida QR Code e registra horário

3. **Emissão de Certificado**
   - Endpoint: `POST /api/registrations/{id}/certificate`
   - Marca certificado como emitido

4. **Captura de Lead via QR Code**
   - Endpoint: `POST /api/leads/capture`
   - Stand captura dados do participante através do QR Code

5. **Avaliação Pós-Evento**
   - Endpoint: `POST /api/evaluations`
   - Participante avalia o evento

## 📈 Relatórios Implementados

### 1. Eventos por Período e Categoria
- **Endpoint**: `GET /api/reports/events-by-period?startDate=&endDate=&categoryId=`
- **Retorna**: Lista de eventos com total de inscritos e check-ins

### 2. Participantes por Evento
- **Endpoint**: `GET /api/reports/participants-by-event/{eventId}`
- **Retorna**: Detalhes completos dos participantes de um evento

### 3. Eventos Mais Populares
- **Endpoint**: `GET /api/reports/popular-events?limit=10`
- **Retorna**: Ranking de eventos por número de inscrições e avaliação

### 4. Organizadores e Seus Eventos
- **Endpoint**: `GET /api/reports/organizers`
- **Retorna**: Estatísticas de cada organizador (total de eventos, participantes, etc.)

## 🚀 Instruções de Instalação e Execução

### Pré-requisitos

- Java 21 (ou superior)
- Maven 3.8+
- MongoDB 6.0+ (local ou Atlas)
- Node.js 18+ e npm
- Git

### Passo 1: Configurar MongoDB

1. Instale o MongoDB Community Edition
2. Inicie o serviço MongoDB:
   ```bash
   mongod
   ```
3. Execute o script de inicialização:
   ```bash
   mongosh < event-manager-backend/mongodb-init.js
   ```

### Passo 2: Configurar e Executar o Backend

1. Navegue até a pasta do backend:
   ```bash
   cd event-manager-backend
   ```

2. Configure a conexão com MongoDB (arquivo já configurado):
   - Arquivo: `src/main/resources/application.properties`
   - MongoDB rodando em: `localhost:27017`
   - Database: `event_manager`

3. Compile e execute:
   ```bash
   mvn clean install
   mvn spring-boot:run
   ```

4. Backend estará disponível em: `http://localhost:8080/api`

### Passo 3: Configurar e Executar o Frontend

1. Navegue até a pasta do frontend:
   ```bash
   cd event-manager-frontend
   ```

2. Instale as dependências:
   ```bash
   npm install
   ```

3. Execute o servidor de desenvolvimento:
   ```bash
   npm run dev
   ```

4. Frontend estará disponível em: `http://localhost:3000`

## 📂 Estrutura do Projeto

```
udesc/
├── event-manager-backend/          # Backend Spring Boot
│   ├── src/main/java/com/udesc/eventmanager/
│   │   ├── model/                  # Entidades MongoDB
│   │   ├── repository/             # Repositories
│   │   ├── service/                # Services (lógica de negócio)
│   │   ├── controller/             # REST Controllers
│   │   ├── dto/                    # DTOs para relatórios
│   │   └── config/                 # Configurações
│   ├── src/main/resources/
│   │   └── application.properties  # Configurações do Spring
│   ├── mongodb-init.js             # Script inicialização MongoDB
│   └── pom.xml                     # Dependências Maven
│
└── event-manager-frontend/         # Frontend Next.js
    ├── src/
    │   ├── app/                    # Páginas (App Router)
    │   │   ├── events/             # Gestão de eventos
    │   │   ├── users/              # Gestão de usuários
    │   │   ├── registrations/      # Inscrições e check-in
    │   │   └── reports/            # Relatórios
    │   ├── components/             # Componentes reutilizáveis
    │   ├── services/               # Serviços API
    │   ├── types/                  # Tipos TypeScript
    │   └── lib/                    # Utilitários
    └── package.json                # Dependências npm
```

## 📡 Endpoints da API

Todos os endpoints estão disponíveis sem prefixo `/api`:

- `/auth` - Autenticação (login, register)
- `/users` - Usuários (CRUD completo)
- `/events` - Eventos (CRUD completo)
- `/categories` - Categorias (CRUD completo)
- `/locations` - Locais (CRUD completo)
- `/registrations` - Inscrições (CRUD + register, checkin, certificate)
- `/tickets` - Ingressos (CRUD completo)
- `/schedules` - Programação (CRUD completo)
- `/stands` - Stands (CRUD completo)
- `/leads` - Leads (CRUD + capture via QR Code)
- `/evaluations` - Avaliações (CRUD completo)
- `/reports` - Relatórios (events-by-period, participants, popular, organizers)

## 🔐 Usuários Padrão

O sistema cria automaticamente os seguintes usuários:

**Admin:**
- Email: admin@eventmanager.com
- Senha: admin123

**Organizador:**
- Email: maria@techconf.com
- Senha: maria123

**Participante:**
- Email: joao@email.com
- Senha: joao123

**Palestrante:**
- Email: pedro@email.com
- Senha: pedro123

## 🧪 Testando a Aplicação

1. Acesse `http://localhost:3000`
2. Faça login com um dos usuários padrão
3. Navegue pelas diferentes seções:
   - **Eventos**: CRUD completo (ADMIN)
   - **Usuários**: Gerenciamento (ADMIN)
   - **Stands**: CRUD completo (ORGANIZER+)
   - **Leads**: Captura e relatório (ORGANIZER+)
   - **Avaliações**: Criar e visualizar (todos)
   - **Inscrições**: Ver inscrições
   - **Relatórios**: 4 relatórios completos (ORGANIZER+)

## 💾 Backup do Banco de Dados

Para criar um backup do MongoDB:

```bash
mongodump --db event_manager --out ./backup
```

Para restaurar:

```bash
mongorestore --db event_manager ./backup/event_manager
```

## 📝 Observações Importantes

1. **MongoDB Local**: O sistema está configurado para usar MongoDB local na porta 27017
2. **CORS**: Backend configurado para aceitar requisições do frontend (localhost:3000)
3. **Dados de Exemplo**: O script `mongodb-init.js` insere dados iniciais para testes
4. **Validações**: Todas as entidades possuem validações no backend
5. **Índices**: Campos únicos (email, CPF, QR Code) possuem índices no MongoDB

## 👥 Equipe

- [Seu Nome]
- [Nome do Parceiro] (se aplicável)

## 📅 Data de Entrega

Fase 2 - [Data conforme cronograma da disciplina]

## 🎓 Disciplina

Banco de Dados - UDESC
Professora: [Nome da Professora]

---

**Observação**: Este projeto foi desenvolvido exclusivamente para fins acadêmicos como parte da Fase 2 do projeto da disciplina de Banco de Dados, focando na migração de um sistema relacional para NoSQL (MongoDB).
