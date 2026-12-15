# TaskHub Backend

TaskHub is a task management REST API built with Node.js, Express.js, and PostgreSQL.

## Features
- Create, read, update, and delete tasks.
- PostgreSQL persistent database.
- Docker containerization.
- Environment-based configuration.
- API health check.

## API Endpoints
- GET /api/health
- GET /api/tasks
- POST /api/tasks
- PATCH /api/tasks/:id
- DELETE /api/tasks/:id

## Requirements
- Node.js
- PostgreSQL
- Docker
- Docker Compose

## Setup
1. Copy .env.example to .env.
2. Configure database credentials.
3. Install dependencies using npm install.
4. Start the API using npm start.

## Docker
Run docker compose up -d --build.

## Health Check
http://localhost:3000/api/health
