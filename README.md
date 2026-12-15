# Musanze College IT Helpdesk

A Node.js and Express IT support website for Rwanda Polytechnic - Musanze College. It provides a responsive college support portal and an AI-assisted chat for common technical issues.

## Features

- Static college IT helpdesk pages for services, support guidance, portfolio, and contact information
- Responsive Bootstrap interface
- AI chat endpoint powered by the OpenAI Responses API
- Safe, step-by-step fallback guidance when the AI service is unavailable or out of quota
- Input validation for empty and overly long chat messages
- Docker, Kubernetes, GitHub Actions, and Jenkins configuration
- Health endpoint at `/api/health`

## Technology

- Node.js 22
- Express
- OpenAI Node SDK
- dotenv
- HTML, CSS, and JavaScript
- Bootstrap 5
- Docker
- Kubernetes
- GitHub Actions and Jenkins

## Project Structure

```text
.
|-- public/
|   |-- index.html
|   |-- services.html
|   |-- how.html
|   |-- contact.html
|   |-- Portfolio.html
|   |-- app.js
|   `-- style.css
|-- tests/
|   `-- app.test.js
|-- .github/workflows/ci.yml
|-- server.js
|-- Dockerfile
|-- Jenkinsfile
|-- deployment.yaml
|-- service.yaml
|-- prometheus.yml
`-- package.json
```

## Prerequisites

- Node.js 22 or later
- npm
- An OpenAI API key for AI responses
- Docker and/or Kubernetes for containerized deployment

## Local Setup

1. Install dependencies:

   ```bash
   npm install
   ```

2. Create a local environment file:

   ```bash
   copy .env.example .env
   ```

3. Add the required environment values to `.env`:

   ```env
   PORT=3000
   OPENAI_API_KEY=your_openai_api_key
   OPENAI_MODEL=your_model_name
   ```

   `PORT` and `OPENAI_MODEL` are optional. The server defaults to port `3000`. Do not commit `.env` or expose an API key in client-side code.

4. Start the server:

   ```bash
   npm start
   ```

5. Open `http://localhost:3000`.

For automatic server restarts during development:

```bash
npm run dev
```

## API

### Health check

```http
GET /api/health
```

Example response:

```json
{
  "status": "Server is running"
}
```

### Chat

```http
POST /api/chat
Content-Type: application/json

{
  "message": "My college Wi-Fi is not connecting"
}
```

The chat accepts messages of up to 2000 characters. If OpenAI is not configured or its quota has been exhausted, the API returns built-in offline troubleshooting guidance.

## Tests

Run the Node.js test suite:

```bash
npm test
```

The GitHub Actions workflow runs `npm ci` and `npm test` for pushes to `main` or `development` and pull requests to `main`.

## Docker

Build the image:

```bash
docker build -t it-helpdesk:1.0 .
```

Run the application:

```bash
docker run --name it-helpdesk \
  -p 3000:3000 \
  --env-file .env \
  it-helpdesk:1.0
```

The container exposes port `3000`.

## Kubernetes

Apply the deployment and service:

```bash
kubectl apply -f deployment.yaml
kubectl apply -f service.yaml
```

The service uses `NodePort` and exposes the application on node port `30080`. Ensure the `it-helpdesk:1.0` image is available to the Kubernetes cluster. The deployment runs two replicas.

## CI/CD

- `.github/workflows/ci.yml` performs dependency installation and test execution on GitHub Actions.
- `Jenkinsfile` installs dependencies, runs tests, and builds the Docker image.
- `Dockerfile.jenkins` provides a Jenkins image with Docker, Node.js, and npm.

## AI and Safety

The assistant is intended to provide general troubleshooting guidance for:

- Wi-Fi and internet connectivity
- Computers and laptops
- Printers
- Email
- Login and account access
- Software installation
- Network problems

The assistant does not access college systems, create tickets, or verify credentials. Users should never submit passwords or verification codes.

# Screenshots and Evidence

screenshots is located in screenshots folder

