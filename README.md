# ChargeShare API — Back-end com TypeScript (25E3_2)
API REST em TypeScript/Express para agendamento de carregadores de veículos elétricos em condomínios.

## Requisitos atendidos
- Rotas de negócio protegidas por JWT (`/api/bookings`)
- CRUD completo: POST / GET / GET/:id / PUT/:id / DELETE/:id
- Persistência em memória (repositório em array)
- DTOs validados com `class-validator` (update com `@IsOptional()`)
- Arquitetura em camadas: controller → service → repository + middlewares de auth, validação e erro
- Documentação via Swagger em `/docs`
- Logs HTTP com `morgan`
- Testes unitários (Jest + ts-jest): 3 casos do BookingService

## Como rodar
```bash
npm install
npm run dev
# Health: http://localhost:3000/health
# Docs (Swagger): http://localhost:3000/docs

Autenticação

POST http://localhost:3000/api/auth/login
Content-Type: application/json

{
  "email": "admin@condominio.com",
  "password": "123456"
}

