# TaskHub Backend

TaskHub Backend is a RESTful API built with **Node.js, Express.js, and PostgreSQL**. It provides task management functionality with CRUD operations, database connectivity, and Docker-based deployment.

## Features

- Create new tasks.
- Retrieve all tasks.
- Update task completion status.
- Delete tasks.
- PostgreSQL database integration.
- Persistent database storage using Docker volumes.
- Docker Compose multi-container setup.
- Environment-based configuration.
- API health check endpoint.
- Database connection monitoring.

## Technology Stack

| Technology | Purpose |
|---|---|
| Node.js | Backend runtime |
| Express.js | REST API framework |
| PostgreSQL 16 | Relational database |
| Docker | Containerization |
| Docker Compose | Container orchestration |
| Git & GitHub | Version control |

## Project Structure

```text
taskhub-backend/
├── db/
│   └── init.sql
├── .env.example
├── .gitignore
├── Dockerfile
├── docker-compose.yml
├── package.json
├── package-lock.json
├── server.js
└── README.md
```

## Prerequisites

- Node.js 20 or later
- npm
- Docker Desktop
- Git

## Environment Configuration

Create a local environment file:

```bash
cp .env.example .env
```

Configure the following variables:

| Variable | Description |
|---|---|
| PORT | Backend server port |
| DB_HOST | PostgreSQL hostname |
| DB_PORT | PostgreSQL port |
| DB_USER | Database username |
| DB_PASSWORD | Database password |
| DB_NAME | Database name |
| ALLOWED_ORIGINS | Permitted frontend origins |

**Important:** Never commit the `.env` file or expose database credentials.

For Docker Compose, the database hostname is configured as `db` automatically.

## Installation and Setup

Install dependencies:

```bash
npm install
```

Start the backend:

```bash
npm start
```

## Docker Deployment

Build and start the backend and PostgreSQL containers:

```bash
docker compose up -d --build
```

Check running containers:

```bash
docker compose ps
```

View backend logs:

```bash
docker compose logs api
```

The API is available at:

```text
http://localhost:3000
```

## API Endpoints

| Method | Endpoint | Description |
|---|---|---|
| GET | `/api/health` | Check API and database health |
| GET | `/api/tasks` | Retrieve all tasks |
| POST | `/api/tasks` | Create a new task |
| PATCH | `/api/tasks/:id` | Update a task |
| DELETE | `/api/tasks/:id` | Delete a task |

## API Request Examples

### Create a Task

```http
POST /api/tasks
Content-Type: application/json
```

```json
{
  "title": "Complete TaskHub Backend"
}
```

### Update a Task

```http
PATCH /api/tasks/1
Content-Type: application/json
```

```json
{
  "completed": true
}
```

### Retrieve Tasks

```http
GET /api/tasks
```

### Delete a Task

```http
DELETE /api/tasks/1
```

## Health Check

Open:

```text
http://localhost:3000/api/health
```

A successful response confirms API and database connectivity.

## Database Persistence

TaskHub uses a named Docker volume called `postgres_data` to preserve PostgreSQL data.

Restart containers:

```bash
docker compose restart
```

The database records remain available after container restarts.

**Warning:** Avoid `docker compose down -v` when you want to preserve database data because it removes named volumes.

## Testing

The following operations should be tested:

- Create a task using POST.
- Retrieve tasks using GET.
- Update task completion using PATCH.
- Delete a task using DELETE.
- Verify API health and database connectivity.
- Restart Docker containers and verify database persistence.

## Security

- Environment credentials are stored locally in `.env`.
- `.env` is excluded through `.gitignore`.
- `.env.example` provides configuration templates.
- Database credentials should never be committed to GitHub.

## License

This project is developed as part of an academic cloud computing assignment.