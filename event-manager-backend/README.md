# Event Manager Backend - Spring Boot + MongoDB

## Tecnologias

- Java 21
- Spring Boot 3.2.0
- Spring Data MongoDB
- Maven
- Lombok

## Configuração

### MongoDB

Certifique-se de que o MongoDB está rodando localmente:

```bash
mongod
```

### Executar Aplicação

```bash
mvn clean install
mvn spring-boot:run
```

A aplicação estará disponível em: `http://localhost:8080/api`

## Estrutura

- `model/` - Entidades do MongoDB
- `repository/` - Interfaces MongoRepository
- `service/` - Lógica de negócio
- `controller/` - Endpoints REST
- `dto/` - Data Transfer Objects
- `config/` - Configurações (CORS, etc)

## Inicialização do Banco

Execute o script na raiz do projeto:

```bash
mongosh < mongodb-init.js
```

## Testes

Use Postman, Insomnia ou curl para testar os endpoints.

Exemplo:
```bash
curl http://localhost:8080/api/users
```
