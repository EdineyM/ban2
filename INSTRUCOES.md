# Sistema Gerenciador de Eventos - Guia de Execução Rápida

## ⚡ Início Rápido

### 1. MongoDB (Terminal 1)
```powershell
# Iniciar MongoDB
mongod

# Em outro terminal, executar script de inicialização
mongosh
use event_manager
# Cole o conteúdo do arquivo mongodb-init.js
```

### 2. Backend (Terminal 2)
```powershell
cd event-manager-backend
mvn spring-boot:run
```

Aguarde a mensagem: `Started EventManagerApplication`

### 3. Frontend (Terminal 3)
```powershell
cd event-manager-frontend
npm install
npm run dev
```

### 4. Acessar Sistema
Abra o navegador em: `http://localhost:3000`

## ✅ Checklist de Verificação

- [ ] MongoDB rodando na porta 27017
- [ ] Backend rodando na porta 8080
- [ ] Frontend rodando na porta 3000
- [ ] Navegador acessando localhost:3000

## 🔗 URLs Importantes

- Frontend: http://localhost:3000
- Backend API: http://localhost:8080/api
- Exemplo de endpoint: http://localhost:8080/api/users

## 📝 Usuários de Teste

Após executar `mongodb-init.js`:

| Email | Senha | Papel |
|-------|-------|-------|
| admin@udesc.br | admin123 | ADMIN |
| prof.silva@udesc.br | org123 | ORGANIZER |
| maria.santos@email.com | part123 | PARTICIPANT |
| dr.costa@email.com | speak123 | SPEAKER |

## 🐛 Solução de Problemas

### Backend não inicia
- Verifique se MongoDB está rodando
- Confirme que a porta 8080 está livre
- Execute: `mvn clean install` antes de `mvn spring-boot:run`

### Frontend não inicia
- Execute: `npm install` novamente
- Confirme que a porta 3000 está livre
- Verifique se o Node.js 18+ está instalado

### Erro de conexão entre Frontend e Backend
- Verifique se o backend está rodando
- Confirme CORS configurado corretamente
- Teste endpoint: http://localhost:8080/api/users no navegador

## 📦 Estrutura de Entrega

Para entregar o projeto, inclua:

1. ✅ README.md principal (já criado)
2. ✅ Código fonte do backend
3. ✅ Código fonte do frontend
4. ✅ Script mongodb-init.js
5. ✅ Este guia (INSTRUCOES.md)

## 🎥 Para o Vídeo de Demonstração

Mostre:

1. **CRUD de Eventos**: Criar, editar, listar, deletar
2. **CRUD de Usuários**: Diferentes papéis (roles)
3. **Processo: Inscrição**: POST /api/registrations/register
4. **Processo: Check-in**: Usando QR Code
5. **Processo: Captura de Lead**: Stand captura QR do participante
6. **Relatório 1**: Eventos por período
7. **Relatório 2**: Participantes por evento
8. **Relatório 3**: Eventos mais populares
9. **Relatório 4**: Organizadores e estatísticas

## 📊 Comandos MongoDB Úteis

```javascript
// Ver todas as coleções
show collections

// Contar documentos
db.users.countDocuments()
db.events.countDocuments()

// Ver todos os usuários
db.users.find().pretty()

// Ver eventos com detalhes
db.events.find().pretty()

// Limpar coleção (se necessário)
db.registrations.deleteMany({})
```

## 🚀 Deploy (Opcional)

### Backend
- Heroku, Railway, ou Render
- Usar MongoDB Atlas para produção

### Frontend
- Vercel (recomendado para Next.js)
- Netlify
- GitHub Pages (não recomendado para SSR)

---

**Boa sorte com a apresentação! 🎓**
