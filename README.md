# Student Management System (DevOps Project)

A small full stack application to add, view, update and delete students, built to demonstrate a complete DevOps workflow: source control, CI, automated tests, containers, infrastructure as code, configuration management and deployment.

Course: DevOps (SEN 429), Assignment 2, Fall 2026, Bahria University Karachi Campus

## Tech Stack

| Layer | Technology |
| --- | --- |
| Client | React 18 with Vite |
| Server | Express 4 on Node.js 22 |
| Database | PostgreSQL 16 |
| CI | GitHub Actions |
| Containers | Docker and Docker Compose |
| Infrastructure as Code | Terraform (Docker provider) |
| Configuration Management | Ansible |

## Project Structure

```
.
├── client/              React + Vite frontend
├── server/              Express API and tests (server/test/students.test.js)
├── terraform/           Terraform configuration (Docker provider)
├── ansible/             Inventory, playbook and templates
├── .github/workflows/   CI pipeline (ci.yml)
├── Dockerfile           Multi stage build
└── docker-compose.yml   App and database services
```

## API

| Method | Endpoint | Description |
| --- | --- | --- |
| GET | `/api/health` | Health check |
| GET | `/api/students` | List all students |
| POST | `/api/students` | Add a student |
| PUT | `/api/students/:id` | Update a student |
| DELETE | `/api/students/:id` | Delete a student |

## Getting Started

### Prerequisites

- Node.js 22
- Docker and Docker Compose
- Terraform (only for the Terraform section)

### Run Locally (development)

1. Start the development database:

   ```bash
   docker run -d --name sms-db -p 5433:5432 -e POSTGRES_PASSWORD=<your_password> postgres:16
   ```

   The host port is 5433 and it maps to port 5432 inside the container.

2. Start the server:

   ```bash
   cd server
   npm install
   npm start
   ```

3. Start the client:

   ```bash
   cd client
   npm install
   npm run dev
   ```

Set the database connection values in a `.env` file inside `server` to match your own setup.

### Run with Docker Compose

```bash
docker compose up -d --build
```

The application is then available at http://localhost:8080 (host port 8080 maps to container port 5000). The Compose file defines an `app` service and a `db` service, a named volume `db-data` for database storage, and a health check.

To stop it:

```bash
docker compose down
```

## Testing

Six tests use the Node test runner and live in `server/test/students.test.js`. They cover the health check, rejection of missing fields, and adding, viewing, updating and deleting a student.

```bash
cd server
npm test
```

The same tests run automatically in GitHub Actions.

## Continuous Integration

The workflow in `.github/workflows/ci.yml` runs on GitHub Actions. It:

1. Checks out the code
2. Builds the React client
3. Installs server dependencies
4. Runs the tests against a PostgreSQL service

## Docker

The `Dockerfile` is a multi stage build. The first stage builds the React client and the final stage serves it through Express. `docker-compose.yml` runs the app and the PostgreSQL database together.

## Terraform

The `terraform` folder uses the Docker provider and creates a network, a volume, two images, a database container and an application container.

Input variables: `docker_host`, `db_password`, `app_port`

Outputs: `app_url`, `containers`

The application runs on port 8081 with Terraform.

```bash
cd terraform
terraform init
terraform validate
terraform plan
terraform apply
terraform output
terraform destroy
```

Note: `keep_locally = true` is set on the PostgreSQL image so that `terraform destroy` does not remove an image that other containers are using.

## Ansible

Ansible does not run natively on Windows, so an Ubuntu 24.04 Docker container acts as both the control node and the managed host (local connection). The playbook:

- Installs curl, git and nodejs
- Creates the application directory
- Writes the environment file from a template
- Copies the server `package.json`

The first run reported `changed=4` and the second run reported `changed=0`, which shows the playbook is idempotent.

## Git Workflow

- `main` holds the stable code
- `develop` is the integration branch
- Feature branches (`feature/update-student`, `feature/delete-student`, `feature/ci`, `feature/docker`, `feature/terraform`, `feature/ansible`) were merged into `develop` with merge commits

## Author

Replace with your name, enrollment number and class section.

Repository: https://github.com/jawadUlHassan069/student-management-devops