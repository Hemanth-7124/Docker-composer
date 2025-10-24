# Todo List Application

A fullstack Todo List application with **separate frontend and backend** services, built with **Nuxt.js 3**, **Node.js/Express**, **MySQL**, and **Docker**.

## Features

- ✅ Separate Frontend and Backend with independent package management (pnpm)
- ✅ Create, Read, Update, and Delete todos
- ✅ Mark todos as completed/incomplete
- ✅ Clean and responsive UI with Tailwind CSS
- ✅ RESTful API built with Express
- ✅ MySQL database for persistent storage
- ✅ Fully containerized with Docker Compose
- ✅ Health checks for all services

## Architecture

This application uses a **microservices architecture** with three separate containers:

```
┌─────────────────────────────────────┐
│   Browser (http://localhost:3000)   │
└────────────────┬────────────────────┘
                 │
        ┌────────▼─────────┐
        │   FRONTEND       │
        │   CONTAINER      │  Port 3000
        │                  │
        │  Nuxt.js 3       │  ← Vue pages + components
        │  Tailwind CSS    │
        └────────┼─────────┘
                 │
                 │ HTTP API Calls
                 │ (http://backend:5000/api)
                 ↓
        ┌────────────────┐
        │   BACKEND      │
        │   CONTAINER    │   Port 5000
        │                │
        │  Node.js       │   ← Express REST API
        │  Express       │
        └────────┼───────┘
                 │
                 │ MySQL Protocol
                 │ (mysql:3306)
                 ↓
        ┌────────────────┐
        │   MYSQL        │
        │   CONTAINER    │   Port 3306
        │                │
        │  Database:     │
        │  todoapp       │
        └────────────────┘
```

**Key Points:**
- **Frontend (Port 3000)**: Nuxt.js application with its own package.json and pnpm
- **Backend (Port 5000)**: Express API with its own package.json and pnpm
- **Database (Port 3306)**: MySQL 8.0 for data persistence
- **Communication**: Frontend → Backend → MySQL

## Tech Stack

### Frontend
- **Nuxt.js 3** - Vue.js framework
- **Vue 3** - Progressive JavaScript framework
- **Tailwind CSS** - Utility-first CSS
- **TypeScript** - Type safety
- **pnpm** - Package manager

### Backend
- **Node.js 20** - JavaScript runtime
- **Express 4** - Web framework
- **MySQL2** - MySQL client
- **CORS** - Cross-origin resource sharing
- **pnpm** - Package manager

### Database
- **MySQL 8.0** - Relational database

### DevOps
- **Docker** - Containerization
- **Docker Compose** - Multi-container orchestration

## Project Structure

```
todo-app/                           # Root directory
├── frontend/                       # Frontend application (Nuxt.js)
│   ├── components/                 # Vue components
│   │   ├── TodoForm.vue
│   │   ├── TodoItem.vue
│   │   └── TodoList.vue
│   ├── pages/                      # Nuxt pages
│   │   └── index.vue
│   ├── composables/                # Composable functions
│   │   └── useTodos.ts
│   ├── app.vue
│   ├── nuxt.config.ts
│   ├── tsconfig.json
│   ├── package.json                # Frontend dependencies (pnpm)
│   ├── Dockerfile                  # Frontend container
│   ├── .dockerignore
│   └── .gitignore
│
├── backend/                        # Backend application (Express)
│   ├── src/
│   │   ├── controllers/            # Business logic
│   │   │   └── todoController.js
│   │   ├── routes/                 # API routes
│   │   │   └── todoRoutes.js
│   │   ├── config/                 # Configuration
│   │   │   └── database.js
│   │   └── server.js               # Entry point
│   ├── init.sql                    # Database initialization script
│   ├── package.json                # Backend dependencies (pnpm)
│   ├── Dockerfile                  # Backend container
│   ├── .dockerignore
│   └── .gitignore
│
├── docker-compose.yml              # Orchestrates all 3 services
├── .env                            # Environment variables
├── .env.example                    # Environment template
└── README.md                       # This file
```

## Getting Started

### Prerequisites

- **Docker** (version 20.10+)
- **Docker Compose** (version 2.0+)

### 1. Clone and Navigate

```bash
git clone <repository-url>
cd todo-app
```

### 2. Configure Environment

Copy `.env.example` to `.env` (or use defaults):

```bash
cp .env.example .env
```

Default configuration:
```env
MYSQL_ROOT_PASSWORD=rootpassword
MYSQL_DATABASE=todoapp
MYSQL_USER=todouser
MYSQL_PASSWORD=todopassword
```

### 3. Start All Services

```bash
docker-compose up --build
```

This will start **3 containers**:
- Frontend on http://localhost:3000
- Backend on http://localhost:5000
- MySQL on localhost:3306

### 4. Access the Application

Open your browser:
```
http://localhost:3000
```

## API Endpoints

Backend API is available at `http://localhost:5000/api`

| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/api/todos` | Get all todos |
| POST | `/api/todos` | Create a new todo |
| PUT | `/api/todos/:id` | Update a todo |
| DELETE | `/api/todos/:id` | Delete a todo |
| GET | `/health` | Backend health check |

### Example API Requests

**Get all todos:**
```bash
curl http://localhost:5000/api/todos
```

**Create a todo:**
```bash
curl -X POST http://localhost:5000/api/todos \
  -H "Content-Type: application/json" \
  -d '{"title":"Learn Docker","description":"Master containerization","completed":false}'
```

**Update a todo:**
```bash
curl -X PUT http://localhost:5000/api/todos/1 \
  -H "Content-Type: application/json" \
  -d '{"completed":true}'
```

**Delete a todo:**
```bash
curl -X DELETE http://localhost:5000/api/todos/1
```

## Development

### Running Frontend Locally

```bash
cd frontend
pnpm install
pnpm dev
```

Access at: http://localhost:3000

**Note**: Update `nuxt.config.ts` to point to local backend:
```typescript
apiBase: 'http://localhost:5000/api'
```

### Running Backend Locally

```bash
cd backend
pnpm install
pnpm dev
```

Access at: http://localhost:5000

**Note**: Ensure MySQL is running (via Docker or locally)

### Running MySQL Only

```bash
docker-compose up mysql
```

## Docker Commands

### Start all services
```bash
docker-compose up
```

### Start in background
```bash
docker-compose up -d
```

### Rebuild and start
```bash
docker-compose up --build
```

### Stop all services
```bash
docker-compose down
```

### Stop and remove volumes (clears database)
```bash
docker-compose down -v
```

### View logs
```bash
docker-compose logs -f
docker-compose logs -f frontend   # Frontend only
docker-compose logs -f backend    # Backend only
docker-compose logs -f mysql      # MySQL only
```

### Check service status
```bash
docker-compose ps
```

### Access MySQL CLI
```bash
docker exec -it todo-mysql mysql -u todouser -p
# Password: todopassword
```

### Access backend container
```bash
docker exec -it todo-backend sh
```

### Access frontend container
```bash
docker exec -it todo-frontend sh
```

## Port Configuration

| Service | Container Name | Internal Port | External Port |
|---------|---------------|---------------|---------------|
| Frontend | `todo-frontend` | 3000 | 3000 |
| Backend | `todo-backend` | 5000 | 5000 |
| MySQL | `todo-mysql` | 3306 | 3306 |

## Database Schema

```sql
CREATE TABLE todos (
  id INT AUTO_INCREMENT PRIMARY KEY,
  title VARCHAR(255) NOT NULL,
  description TEXT,
  completed BOOLEAN DEFAULT FALSE,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
);
```

## Service Dependencies

```
MySQL → Backend → Frontend
  ↑        ↑          ↑
  │        │          │
Starts  Waits for  Waits for
first   MySQL to   Backend to
        be healthy be healthy
```

Each service has health checks to ensure proper startup order.

## Troubleshooting

### Services won't start

Check logs:
```bash
docker-compose logs
```

### Database connection error

Verify MySQL is healthy:
```bash
docker-compose ps
```

Look for "healthy" status.

### Port already in use

Change ports in `docker-compose.yml`:
```yaml
ports:
  - "3001:3000"  # Frontend
  - "5001:5000"  # Backend
```

### Clear everything and restart

```bash
docker-compose down -v
docker system prune -a
docker-compose up --build
```

## Why Separate Frontend and Backend?

✅ **Independent Scaling**: Scale frontend and backend separately
✅ **Separate Package Management**: Each has its own dependencies with pnpm
✅ **Technology Flexibility**: Easy to swap frontend or backend
✅ **Team Organization**: Different teams can work independently
✅ **Better Security**: Clear API boundaries
✅ **Microservices Ready**: Can add more services easily

## Contributing

Contributions welcome! Please submit a Pull Request.

## License

MIT License

## Author

Created with ❤️ using Claude Code
