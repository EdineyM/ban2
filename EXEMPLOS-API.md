# Exemplos de Requisições - API REST

Este arquivo contém exemplos de requisições HTTP para testar todos os endpoints da API.
Use Postman, Insomnia, ou curl.

## Base URL
```
http://localhost:8080/api
```

---

## 👤 USERS - CRUD

### 1. Criar Usuário (POST /users)
```json
POST http://localhost:8080/api/users
Content-Type: application/json

{
  "email": "novo.usuario@email.com",
  "password": "senha123",
  "name": "Novo Usuário",
  "phone": "(48) 99999-9999",
  "cpf": "123.456.789-00",
  "role": "PARTICIPANT"
}
```

### 2. Listar Todos (GET /users)
```
GET http://localhost:8080/api/users
```

### 3. Buscar por ID (GET /users/{id})
```
GET http://localhost:8080/api/users/674a1b2c3d4e5f6789abcdef
```

### 4. Buscar por Role (GET /users/role/{role})
```
GET http://localhost:8080/api/users/role/ORGANIZER
```

### 5. Atualizar (PUT /users/{id})
```json
PUT http://localhost:8080/api/users/674a1b2c3d4e5f6789abcdef
Content-Type: application/json

{
  "email": "usuario.atualizado@email.com",
  "name": "Nome Atualizado",
  "phone": "(48) 98888-8888",
  "cpf": "123.456.789-00",
  "role": "ORGANIZER",
  "organization": "UDESC"
}
```

### 6. Deletar (DELETE /users/{id})
```
DELETE http://localhost:8080/api/users/674a1b2c3d4e5f6789abcdef
```

---

## 🏷️ CATEGORIES - CRUD

### Criar Categoria
```json
POST http://localhost:8080/api/categories
Content-Type: application/json

{
  "name": "Tecnologia",
  "description": "Eventos de tecnologia e inovação",
  "icon": "laptop"
}
```

### Listar Categorias
```
GET http://localhost:8080/api/categories
```

---

## 📍 LOCATIONS - CRUD

### Criar Local
```json
POST http://localhost:8080/api/locations
Content-Type: application/json

{
  "name": "Centro de Convenções UDESC",
  "address": "Av. Madre Benvenuta, 2007",
  "city": "Florianópolis",
  "state": "SC",
  "zipCode": "88036-133",
  "capacity": 500,
  "latitude": -27.6030,
  "longitude": -48.5182
}
```

### Listar Locais
```
GET http://localhost:8080/api/locations
```

---

## 🎉 EVENTS - CRUD

### Criar Evento
```json
POST http://localhost:8080/api/events
Content-Type: application/json

{
  "name": "Workshop de IA",
  "description": "Introdução a Inteligência Artificial e Machine Learning",
  "imageUrl": "https://example.com/image.jpg",
  "startDate": "2024-12-20T14:00:00",
  "endDate": "2024-12-20T18:00:00",
  "organizer": {
    "id": "674a1b2c3d4e5f6789abcdef"
  },
  "category": {
    "id": "674a1b2c3d4e5f6789abcd01"
  },
  "location": {
    "id": "674a1b2c3d4e5f6789abcd02"
  },
  "maxParticipants": 100,
  "status": "PUBLISHED",
  "requiresTicket": true
}
```

### Listar Eventos
```
GET http://localhost:8080/api/events
```

### Buscar por Organizador
```
GET http://localhost:8080/api/events/organizer/674a1b2c3d4e5f6789abcdef
```

### Buscar por Categoria
```
GET http://localhost:8080/api/events/category/674a1b2c3d4e5f6789abcd01
```

### Buscar por Status
```
GET http://localhost:8080/api/events/status/PUBLISHED
```

### Buscar por Período
```
GET http://localhost:8080/api/events/period?start=2024-12-01T00:00:00&end=2024-12-31T23:59:59
```

---

## 🎫 TICKETS - CRUD

### Criar Ticket
```json
POST http://localhost:8080/api/tickets
Content-Type: application/json

{
  "event": {
    "id": "674a1b2c3d4e5f6789event1"
  },
  "type": "VIP",
  "description": "Acesso completo + coffee break premium",
  "price": 150.00,
  "quantity": 50,
  "availableQuantity": 50,
  "active": true
}
```

### Listar Tickets de um Evento
```
GET http://localhost:8080/api/tickets/event/674a1b2c3d4e5f6789event1
```

---

## 📝 REGISTRATIONS - CRUD + Processos de Negócio

### 1. Inscrever Participante (Processo de Negócio)
```json
POST http://localhost:8080/api/registrations/register
Content-Type: application/json

{
  "event": {
    "id": "674a1b2c3d4e5f6789event1"
  },
  "participant": {
    "id": "674a1b2c3d4e5f6789user01"
  },
  "ticket": {
    "id": "674a1b2c3d4e5f6789ticket1"
  }
}
```
**Resposta**: Retorna o registro com QR Code gerado automaticamente.

### 2. Fazer Check-in (Processo de Negócio)
```json
POST http://localhost:8080/api/registrations/checkin
Content-Type: application/json

{
  "qrCode": "a1b2c3d4-e5f6-7890-abcd-ef1234567890"
}
```

### 3. Emitir Certificado (Processo de Negócio)
```json
POST http://localhost:8080/api/registrations/674a1b2c3d4e5f6789reg001/certificate
Content-Type: application/json

{
  "certificateUrl": "https://example.com/certificates/cert-001.pdf"
}
```

### 4. Listar Inscrições de um Evento
```
GET http://localhost:8080/api/registrations/event/674a1b2c3d4e5f6789event1
```

---

## 📅 SCHEDULES - CRUD

### Criar Programação
```json
POST http://localhost:8080/api/schedules
Content-Type: application/json

{
  "event": {
    "id": "674a1b2c3d4e5f6789event1"
  },
  "title": "Palestra: Futuro da IA",
  "description": "Discussão sobre tendências em IA",
  "startTime": "2024-12-20T14:00:00",
  "endTime": "2024-12-20T15:30:00",
  "speaker": {
    "id": "674a1b2c3d4e5f6789speaker1"
  },
  "room": "Auditório Principal",
  "type": "TALK"
}
```

### Listar Programação de um Evento
```
GET http://localhost:8080/api/schedules/event/674a1b2c3d4e5f6789event1
```

---

## 🏢 STANDS - CRUD

### Criar Stand
```json
POST http://localhost:8080/api/stands
Content-Type: application/json

{
  "event": {
    "id": "674a1b2c3d4e5f6789event1"
  },
  "companyName": "TechCorp Solutions",
  "description": "Soluções em Cloud Computing",
  "logoUrl": "https://example.com/logo.png",
  "contactEmail": "contato@techcorp.com",
  "contactPhone": "(48) 3333-4444",
  "website": "https://techcorp.com",
  "standNumber": "A-15",
  "category": "Patrocinador Gold"
}
```

### Listar Stands de um Evento
```
GET http://localhost:8080/api/stands/event/674a1b2c3d4e5f6789event1
```

---

## 🎯 LEADS - Captura via QR Code (Processo de Negócio)

### Capturar Lead via QR Code do Participante
```json
POST http://localhost:8080/api/leads/capture
Content-Type: application/json

{
  "standId": "674a1b2c3d4e5f6789stand01",
  "qrCode": "a1b2c3d4-e5f6-7890-abcd-ef1234567890",
  "notes": "Interessado em soluções de cloud para sua empresa"
}
```
**Nota**: O sistema busca automaticamente os dados do participante através do QR Code.

### Listar Leads de um Stand
```
GET http://localhost:8080/api/leads/stand/674a1b2c3d4e5f6789stand01
```

---

## ⭐ EVALUATIONS - CRUD

### Criar Avaliação
```json
POST http://localhost:8080/api/evaluations
Content-Type: application/json

{
  "event": {
    "id": "674a1b2c3d4e5f6789event1"
  },
  "participant": {
    "id": "674a1b2c3d4e5f6789user01"
  },
  "rating": 5,
  "comment": "Evento excelente! Muito bem organizado.",
  "organizationRating": 5,
  "contentRating": 4,
  "locationRating": 5
}
```

### Listar Avaliações de um Evento
```
GET http://localhost:8080/api/evaluations/event/674a1b2c3d4e5f6789event1
```

### Média de Avaliação de um Evento
```
GET http://localhost:8080/api/evaluations/event/674a1b2c3d4e5f6789event1/average
```

---

## 📊 RELATÓRIOS

### Relatório 1: Eventos por Período e Categoria
```
GET http://localhost:8080/api/reports/events-by-period?startDate=2024-12-01T00:00:00&endDate=2024-12-31T23:59:59&categoryId=674a1b2c3d4e5f6789cat01
```

**Resposta**:
```json
[
  {
    "eventId": "674a1b2c3d4e5f6789event1",
    "eventName": "Workshop de IA",
    "categoryName": "Tecnologia",
    "startDate": "2024-12-20T14:00:00",
    "endDate": "2024-12-20T18:00:00",
    "totalRegistrations": 85,
    "checkedInCount": 78,
    "organizerName": "Prof. João Silva",
    "locationName": "Centro de Convenções UDESC"
  }
]
```

### Relatório 2: Participantes por Evento
```
GET http://localhost:8080/api/reports/participants-by-event/674a1b2c3d4e5f6789event1
```

**Resposta**:
```json
[
  {
    "participantId": "674a1b2c3d4e5f6789user01",
    "participantName": "Maria Santos",
    "participantEmail": "maria.santos@email.com",
    "participantPhone": "(48) 99999-0003",
    "ticketType": "VIP",
    "registrationStatus": "CHECKED_IN",
    "registeredAt": "2024-12-10T10:30:00",
    "checkedInAt": "2024-12-20T13:45:00",
    "certificateIssued": true
  }
]
```

### Relatório 3: Eventos Mais Populares
```
GET http://localhost:8080/api/reports/popular-events?limit=10
```

**Resposta**:
```json
[
  {
    "eventId": "674a1b2c3d4e5f6789event1",
    "eventName": "Workshop de IA",
    "categoryName": "Tecnologia",
    "registrationCount": 95,
    "checkedInCount": 88,
    "averageRating": 4.7,
    "status": "COMPLETED"
  }
]
```

### Relatório 4: Organizadores e Seus Eventos
```
GET http://localhost:8080/api/reports/organizers
```

**Resposta**:
```json
[
  {
    "organizerId": "674a1b2c3d4e5f6789org01",
    "organizerName": "Prof. João Silva",
    "organizerEmail": "prof.silva@udesc.br",
    "organization": "UDESC - Departamento de Computação",
    "totalEvents": 12,
    "completedEvents": 10,
    "totalParticipants": 856
  }
]
```

---

## 🧪 Fluxo Completo de Teste

### 1. Setup Inicial
```bash
# Execute o script MongoDB
mongosh < mongodb-init.js

# Inicie o backend
mvn spring-boot:run
```

### 2. Verificar Dados Iniciais
```
GET http://localhost:8080/api/users
GET http://localhost:8080/api/categories
GET http://localhost:8080/api/locations
```

### 3. Criar um Evento Completo
1. Criar categoria (se necessário)
2. Criar local (se necessário)
3. Criar evento
4. Criar tickets para o evento
5. Criar programação do evento

### 4. Simular Participante
1. Criar usuário participante
2. Inscrever participante no evento (gera QR Code)
3. Fazer check-in com QR Code
4. Criar avaliação do evento
5. Emitir certificado

### 5. Testar Captura de Leads
1. Criar stand
2. Capturar lead usando QR Code do participante
3. Listar leads do stand

### 6. Gerar Relatórios
1. Eventos por período
2. Participantes do evento
3. Eventos mais populares
4. Estatísticas de organizadores

---

## 💡 Dicas

- Use ferramentas como **Postman** ou **Insomnia** para importar essas requisições
- Salve os IDs retornados para usar nas próximas requisições
- Teste os endpoints de erro (IDs inválidos, dados duplicados)
- Verifique os dados no MongoDB após cada operação

## 🔍 Verificação no MongoDB

```javascript
// Ver todos os eventos
db.events.find().pretty()

// Ver inscrições com detalhes
db.registrations.find().pretty()

// Contar participantes de um evento
db.registrations.countDocuments({ event: ObjectId("...") })

// Ver leads capturados
db.leads.find().pretty()
```

---

**Boa sorte com os testes! 🚀**
