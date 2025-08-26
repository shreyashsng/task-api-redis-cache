# Task Manager API

This project is a simple Node.js REST API for managing tasks, built with Express and Prisma ORM. It supports user authentication with JWT, task CRUD operations, and uses Redis for caching to improve performance. The database schema includes a compound index for efficient querying, and the API exposes basic metrics for monitoring. All configuration is managed via environment variables for flexibility and security.

## Quick Start

1. Clone the repository:
   ```sh
   git clone <repo-url>
   cd task-manager-api
   ```
2. Install dependencies:
   ```sh
   npm install
   ```
3. Create a `.env` file in the root directory with the following variables:
   ```env
   PORT=4000
   DATABASE_URL=your_database_url
   JWT_SECRET=your_jwt_secret
   REDIS_URL=your_redis_url
   ```
4. Run database migrations (if using Prisma):
   ```sh
   npx prisma migrate deploy
   ```
5. Start the server:
   ```sh
   node src/server.js
   ```

The API will be available at `http://localhost:4000`.
