# Smart Helpdesk – Phase 1

## Overview

Smart Helpdesk is a ticket management system designed to streamline user support. Phase 1 sets up the foundational backend (API), frontend (UI), and database using Docker for local containerized development.

## Tech Stack

- **Backend:** Node.js, Express, TypeScript, Mongoose
- **Frontend:** React (Vite), TypeScript, Tailwind CSS, DaisyUI
- **Database:** MongoDB
- **DevOps:** Docker & Docker Compose

## Project Structure

```
├── backend/               # Express + TS API
├── frontend/              # React + Vite Client
├── docker/
│   ├── Dockerfile.backend # Backend container
│   ├── Dockerfile.frontend# Frontend container
│   └── docker-compose.yml # Compose configuration
└── README.md              # Project guide
```

## Prerequisites

- Docker Desktop (Windows with WSL2, macOS, or Linux)
- Node.js 20+ (only if running without Docker)
- Git

## Setup & Run (with Docker)

### Clone the repository:

```bash
git clone https://github.com/Kalyanpandaga/smart-helpdesk
cd smart-helpdesk/docker
```

### Start all services (API, Client, MongoDB):

```bash
docker compose -f docker/docker-compose.yml up --build
```

### Access:

- **Frontend (Client):** [http://localhost:5173](http://localhost:5173)
- **Backend (API):** [http://localhost:5000](http://localhost:5000)
- **Health Check:** [http://localhost:5000/healthz](http://localhost:5000/healthz)

## Environment Variables

Create `.env` files in `backend/` and `frontend/` directories. Example for backend:

```env
PORT=8080
MONGO_URI=mongodb://mongo:27017/smart_helpdesk
ALLOWED_ORIGINS=http://localhost:5173
JWT_PRIVATE_KEY=<your jwt secreat key>
```
