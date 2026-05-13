# Sigeli – Sistema Inteligente de Gestão de Licitações

Sigeli é uma plataforma centralizada para visualizar, filtrar, analisar e gerenciar oportunidades de licitações públicas federais.

> O Sigeli **não** consulta o PNCP diretamente. Ele recebe licitações via endpoint HTTP alimentado por um serviço parceiro de coleta.

---

## Stack

| Camada   | Tecnologia                                          |
|----------|-----------------------------------------------------|
| Backend  | Java 17 · Spring Boot 3 · Maven · PostgreSQL        |
| Frontend | React 18 · TypeScript 5 · Vite 5 · TailwindCSS     |
| Auth     | Spring Security + JWT                               |
| Deploy   | Docker · docker-compose (ver DevOps issue)          |

---

## Rodando localmente

### Pré-requisitos

- Java 17+
- Maven 3.9+
- Node 20+
- PostgreSQL 16 rodando localmente (ou via Docker — *ver docker-compose.yml, preenchido pela issue de DevOps*)

### Backend

```bash
cd backend
cp .env.example .env          # edite as variáveis
source .env                   # ou use direnv
mvn spring-boot:run -Dspring-boot.run.profiles=dev
```

O backend sobe em `http://localhost:8080`.
- Health check: `GET http://localhost:8080/api/health`
- Actuator:     `GET http://localhost:8080/actuator/health`
- Swagger UI:   `http://localhost:8080/swagger-ui.html`

### Frontend

```bash
cd frontend
cp .env.example .env.local
npm install
npm run dev
```

O frontend sobe em `http://localhost:5173`.
- Dashboard: `http://localhost:5173/dashboard`

### docker-compose

*Preenchido pela issue de DevOps ([SIG-3](/SIG/issues/SIG-3)) — ver docker-compose.yml quando disponível.*

---

## Politica de Branching

| Branch         | Origem | PR alvo |
|----------------|--------|---------|
| `main`         | —      | —       |
| `dev`          | `main` | —       |
| `feat/<scope>` | `dev`  | `dev`   |
| `fix/<scope>`  | `dev`  | `dev`   |

**Nunca** abra PR direto para `main`. Consulte [CONTRIBUTING.md](./CONTRIBUTING.md) para detalhes.

---

## Estrutura do Repositório

```
sigeli/
├── backend/          # Spring Boot (Java 17)
│   ├── src/main/java/com/sigeli/sigeli/
│   │   ├── controller/
│   │   ├── service/
│   │   ├── repository/
│   │   ├── model/
│   │   ├── dto/{request,response}/
│   │   ├── config/
│   │   ├── security/
│   │   └── exception/
│   └── src/main/resources/
│       ├── application.yml
│       ├── application-dev.yml
│       └── db/migration/
├── frontend/         # React + TS + Vite + Tailwind
│   └── src/
│       ├── pages/
│       └── components/
└── CONTRIBUTING.md
```
