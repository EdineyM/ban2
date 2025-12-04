// Script de inicialização do MongoDB para o Sistema Gerenciador de Eventos
// Execute este script no MongoDB Shell ou MongoDB Compass

// 1. Criar banco de dados
use event_manager

// 2. Criar coleções
db.createCollection("users")
db.createCollection("categories")
db.createCollection("locations")
db.createCollection("events")
db.createCollection("tickets")
db.createCollection("registrations")
db.createCollection("schedules")
db.createCollection("stands")
db.createCollection("leads")
db.createCollection("evaluations")

// 3. Criar índices
db.users.createIndex({ "email": 1 }, { unique: true })
db.users.createIndex({ "cpf": 1 }, { unique: true })
db.registrations.createIndex({ "event": 1, "participant": 1 }, { unique: true })
db.registrations.createIndex({ "qrCode": 1 }, { unique: true })

// 4. Inserir dados de exemplo - Categorias
db.categories.insertMany([
  {
    _id: ObjectId(),
    name: "Tecnologia",
    description: "Eventos relacionados a tecnologia e inovação",
    icon: "laptop"
  },
  {
    _id: ObjectId(),
    name: "Negócios",
    description: "Eventos corporativos e de empreendedorismo",
    icon: "briefcase"
  },
  {
    _id: ObjectId(),
    name: "Educação",
    description: "Eventos educacionais e acadêmicos",
    icon: "book"
  },
  {
    _id: ObjectId(),
    name: "Saúde",
    description: "Eventos da área da saúde e bem-estar",
    icon: "heart"
  }
])

// 5. Inserir dados de exemplo - Locais
db.locations.insertMany([
  {
    _id: ObjectId(),
    name: "Centro de Convenções UDESC",
    address: "Av. Madre Benvenuta, 2007",
    city: "Florianópolis",
    state: "SC",
    zipCode: "88036-133",
    capacity: 500,
    latitude: -27.6030,
    longitude: -48.5182
  },
  {
    _id: ObjectId(),
    name: "Auditório Central",
    address: "Campus Universitário",
    city: "Joinville",
    state: "SC",
    zipCode: "89219-710",
    capacity: 300,
    latitude: -26.3045,
    longitude: -48.8487
  }
])

// 6. Inserir dados de exemplo - Usuários
db.users.insertMany([
  {
    _id: ObjectId(),
    email: "admin@udesc.br",
    password: "admin123",
    name: "Administrador Sistema",
    phone: "(48) 99999-0001",
    cpf: "111.111.111-11",
    role: "ADMIN",
    createdAt: new Date(),
    updatedAt: new Date()
  },
  {
    _id: ObjectId(),
    email: "prof.silva@udesc.br",
    password: "org123",
    name: "Prof. João Silva",
    phone: "(48) 99999-0002",
    cpf: "222.222.222-22",
    role: "ORGANIZER",
    organization: "UDESC - Departamento de Computação",
    createdAt: new Date(),
    updatedAt: new Date()
  },
  {
    _id: ObjectId(),
    email: "maria.santos@email.com",
    password: "part123",
    name: "Maria Santos",
    phone: "(48) 99999-0003",
    cpf: "333.333.333-33",
    role: "PARTICIPANT",
    createdAt: new Date(),
    updatedAt: new Date()
  },
  {
    _id: ObjectId(),
    email: "dr.costa@email.com",
    password: "speak123",
    name: "Dr. Carlos Costa",
    phone: "(48) 99999-0004",
    cpf: "444.444.444-44",
    role: "SPEAKER",
    biography: "Doutor em Ciência da Computação, especialista em IA e Machine Learning",
    createdAt: new Date(),
    updatedAt: new Date()
  },
  {
    _id: ObjectId(),
    email: "ana.oliveira@email.com",
    password: "part123",
    name: "Ana Oliveira",
    phone: "(48) 99999-0005",
    cpf: "555.555.555-55",
    role: "PARTICIPANT",
    createdAt: new Date(),
    updatedAt: new Date()
  }
])

// 7. Referências de IDs para usar nos próximos passos
// Pegue os IDs gerados acima e substitua nos comandos abaixo

print("====================================")
print("Dados iniciais inseridos com sucesso!")
print("====================================")
print("\nPróximos passos:")
print("1. Anote os IDs gerados acima")
print("2. Use esses IDs para criar eventos, inscrições, etc.")
print("3. Inicie o backend Spring Boot")
print("4. Inicie o frontend Next.js")
print("\nExemplo de consulta:")
print("db.users.find().pretty()")
print("db.categories.find().pretty()")
