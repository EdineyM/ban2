# Event Manager Frontend - Next.js + TypeScript

## Tecnologias

- Next.js 14 (App Router)
- React 18
- TypeScript
- Tailwind CSS
- Axios
- date-fns

## Configuração

### Instalar Dependências

```bash
npm install
```

### Executar em Desenvolvimento

```bash
npm run dev
```

A aplicação estará disponível em: `http://localhost:3000`

### Build para Produção

```bash
npm run build
npm start
```

## Estrutura

- `app/` - Páginas e rotas (App Router)
- `components/` - Componentes React reutilizáveis
- `services/` - Serviços de comunicação com API
- `types/` - Definições de tipos TypeScript
- `lib/` - Utilitários e configuração Axios

## Páginas Disponíveis

- `/` - Home
- `/events` - Gestão de eventos
- `/users` - Gestão de usuários
- `/registrations` - Inscrições e check-in
- `/reports` - Relatórios analíticos

## Configuração da API

O frontend está configurado para se conectar ao backend em:
`http://localhost:8080/api`

Para alterar, edite o arquivo: `src/lib/api.ts`
