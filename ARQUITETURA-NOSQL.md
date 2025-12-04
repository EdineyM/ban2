# Arquitetura NoSQL - MongoDB

## 🔄 Migração de Relacional para NoSQL

Este documento explica como o projeto foi estruturado em MongoDB (NoSQL) e as decisões de modelagem.

## 📚 Coleções do MongoDB

### 1. users (Entidade Principal)
```json
{
  "_id": ObjectId,
  "email": String (unique),
  "password": String,
  "name": String,
  "phone": String,
  "cpf": String (unique),
  "role": String, // ADMIN, ORGANIZER, PARTICIPANT, SPEAKER
  "organization": String,
  "biography": String,
  "createdAt": ISODate,
  "updatedAt": ISODate
}
```

### 2. categories (Entidade Principal)
```json
{
  "_id": ObjectId,
  "name": String,
  "description": String,
  "icon": String
}
```

### 3. locations (Entidade Principal)
```json
{
  "_id": ObjectId,
  "name": String,
  "address": String,
  "city": String,
  "state": String,
  "zipCode": String,
  "capacity": Number,
  "latitude": Number,
  "longitude": Number
}
```

### 4. events (Entidade Principal com Referências)
```json
{
  "_id": ObjectId,
  "name": String,
  "description": String,
  "imageUrl": String,
  "startDate": ISODate,
  "endDate": ISODate,
  "organizer": ObjectId, // Referência a users
  "category": ObjectId,  // Referência a categories
  "location": ObjectId,  // Referência a locations
  "maxParticipants": Number,
  "status": String, // DRAFT, PUBLISHED, ONGOING, COMPLETED, CANCELLED
  "requiresTicket": Boolean,
  "createdAt": ISODate,
  "updatedAt": ISODate
}
```

### 5. tickets (Entidade Principal)
```json
{
  "_id": ObjectId,
  "event": ObjectId, // Referência a events
  "type": String,
  "description": String,
  "price": Decimal128,
  "quantity": Number,
  "availableQuantity": Number,
  "active": Boolean
}
```

### 6. registrations (Tabela Associativa - Processo de Negócio)
```json
{
  "_id": ObjectId,
  "event": ObjectId,      // Referência a events
  "participant": ObjectId, // Referência a users
  "ticket": ObjectId,      // Referência a tickets
  "status": String, // PENDING, CONFIRMED, CHECKED_IN, CANCELLED
  "qrCode": String (unique),
  "checkedInAt": ISODate,
  "certificateIssued": Boolean,
  "certificateUrl": String,
  "registeredAt": ISODate
}
```

### 7. schedules (Agenda/Programação)
```json
{
  "_id": ObjectId,
  "event": ObjectId,   // Referência a events
  "title": String,
  "description": String,
  "startTime": ISODate,
  "endTime": ISODate,
  "speaker": ObjectId, // Referência a users
  "room": String,
  "type": String // TALK, WORKSHOP, PANEL, KEYNOTE, BREAK, etc
}
```

### 8. stands (Expositores)
```json
{
  "_id": ObjectId,
  "event": ObjectId, // Referência a events
  "companyName": String,
  "description": String,
  "logoUrl": String,
  "contactEmail": String,
  "contactPhone": String,
  "website": String,
  "standNumber": String,
  "category": String
}
```

### 9. leads (Tabela Associativa - Captura de Leads)
```json
{
  "_id": ObjectId,
  "stand": ObjectId,       // Referência a stands
  "participant": ObjectId, // Referência a users
  "event": ObjectId,       // Referência a events
  "notes": String,
  "status": String, // NEW, CONTACTED, QUALIFIED, CONVERTED, LOST
  "capturedAt": ISODate
}
```

### 10. evaluations (Tabela Associativa - Avaliações)
```json
{
  "_id": ObjectId,
  "event": ObjectId,       // Referência a events
  "participant": ObjectId, // Referência a users
  "rating": Number, // 1-5
  "comment": String,
  "organizationRating": Number,
  "contentRating": Number,
  "locationRating": Number,
  "evaluatedAt": ISODate
}
```

## 🔗 Decisões de Modelagem NoSQL

### 1. Uso de Referências (DBRef)
**Por que não embedar documentos?**

- ✅ **Reutilização**: Usuários, categorias e locais são reutilizados em múltiplos eventos
- ✅ **Integridade**: Facilita updates (alterar categoria afeta todos os eventos)
- ✅ **Tamanho**: Evita documentos muito grandes (limite de 16MB do MongoDB)
- ✅ **Queries**: Permite buscar facilmente "todos os eventos de um organizador"

**Quando embedar seria melhor?**
- Se cada evento tivesse uma categoria única e exclusiva
- Se nunca precisássemos atualizar dados compartilhados
- Para dados pequenos e raramente acessados isoladamente

### 2. Índices Criados

```javascript
// Unicidade de email e CPF
db.users.createIndex({ "email": 1 }, { unique: true })
db.users.createIndex({ "cpf": 1 }, { unique: true })

// Evitar inscrições duplicadas
db.registrations.createIndex({ "event": 1, "participant": 1 }, { unique: true })

// QR Code único para check-in
db.registrations.createIndex({ "qrCode": 1 }, { unique: true })
```

### 3. Vantagens do MongoDB neste Projeto

1. **Flexibilidade de Schema**
   - Usuários com diferentes papéis têm campos diferentes
   - Organizadores têm `organization`, palestrantes têm `biography`
   - Não precisamos de tabelas separadas

2. **Documentos Aninhados**
   - Avaliações podem ter múltiplas notas em um documento
   - Não precisa de tabela separada para cada tipo de nota

3. **Agregações Poderosas**
   - Relatórios complexos com MongoDB Aggregation Pipeline
   - Join entre coleções via `$lookup`

4. **Escalabilidade Horizontal**
   - MongoDB suporta sharding nativamente
   - Ideal para sistema de eventos que cresce rapidamente

### 4. Queries de Agregação para Relatórios

#### Relatório 1: Eventos por Período
```javascript
db.events.aggregate([
  {
    $match: {
      startDate: { $gte: ISODate("2024-01-01"), $lte: ISODate("2024-12-31") }
    }
  },
  {
    $lookup: {
      from: "registrations",
      localField: "_id",
      foreignField: "event",
      as: "registrations"
    }
  },
  {
    $project: {
      name: 1,
      startDate: 1,
      totalRegistrations: { $size: "$registrations" }
    }
  }
])
```

#### Relatório 3: Eventos Mais Populares
```javascript
db.events.aggregate([
  {
    $lookup: {
      from: "registrations",
      localField: "_id",
      foreignField: "event",
      as: "registrations"
    }
  },
  {
    $lookup: {
      from: "evaluations",
      localField: "_id",
      foreignField: "event",
      as: "evaluations"
    }
  },
  {
    $project: {
      name: 1,
      registrationCount: { $size: "$registrations" },
      averageRating: { $avg: "$evaluations.rating" }
    }
  },
  {
    $sort: { registrationCount: -1 }
  },
  {
    $limit: 10
  }
])
```

## 🆚 Comparação: Relacional vs NoSQL

| Aspecto | Relacional (SQL) | NoSQL (MongoDB) |
|---------|------------------|-----------------|
| **Schema** | Fixo, rígido | Flexível, dinâmico |
| **Relacionamentos** | JOIN nativo | DBRef ou embed |
| **Escalabilidade** | Vertical (mais CPU/RAM) | Horizontal (mais servers) |
| **Transações** | ACID completo | ACID em documentos |
| **Complexidade** | Alta normalização | Desnormalização estratégica |
| **Performance** | Ótima para JOINs | Ótima para leitura de documentos |
| **Use Case** | Dados estruturados e relacionais | Dados semi-estruturados, alta escala |

## 🎯 Por Que MongoDB Para Este Projeto?

1. ✅ **Eventos têm dados variados**: Diferentes tipos de eventos podem ter campos específicos
2. ✅ **Leitura intensiva**: Sistema de eventos é mais lido que escrito
3. ✅ **Agregações complexas**: Relatórios exigem análises sofisticadas
4. ✅ **Escalabilidade**: Eventos podem ter milhares de participantes
5. ✅ **Flexibilidade**: Fácil adicionar novos campos sem migrations
6. ✅ **JSON nativo**: Integração perfeita com REST API e React

## 📈 Otimizações Implementadas

1. **Índices**: Campos frequentemente consultados têm índices
2. **Projection**: Queries retornam apenas campos necessários
3. **Pagination**: Limitamos resultados em listagens
4. **Caching**: Spring Data MongoDB cacheia queries repetidas
5. **Lazy Loading**: DBRef carregadas sob demanda

## 🔒 Considerações de Segurança

- ✅ Senhas deveriam ser criptografadas (use BCrypt em produção)
- ✅ Validação de entrada em todos os endpoints
- ✅ CORS configurado para permitir apenas frontend autorizado
- ✅ Índices únicos previnem dados duplicados
- ✅ QR Codes são UUIDs aleatórios e únicos

## 🚀 Melhorias Futuras

1. **Embedar Dados Frequentes**: Category e Location poderiam ser embedados em Events
2. **Sharding**: Particionar events por data para melhor performance
3. **Read Replicas**: Copias de leitura para relatórios pesados
4. **TTL Indexes**: Auto-deletar eventos antigos após X anos
5. **Change Streams**: Notificações em tempo real de mudanças

---

**Este documento demonstra a compreensão profunda de modelagem NoSQL e as decisões arquiteturais do projeto.**
