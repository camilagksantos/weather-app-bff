# 🌐 Weather App BFF (Backend For Frontend)

A Node.js/Express backend service that acts as an intermediary layer between the Angular frontend and external weather APIs, providing caching, rate limiting, and data transformation.

![Node.js](https://img.shields.io/badge/Node.js-18-green?logo=node.js)
![TypeScript](https://img.shields.io/badge/TypeScript-5.6-blue?logo=typescript)
![Express](https://img.shields.io/badge/Express-4.21-lightgrey?logo=express)
![Docker](https://img.shields.io/badge/Docker-Ready-2496ED?logo=docker)

---

## 📋 Table of Contents

- [Overview](#-overview)
- [Features](#-features)
- [Architecture](#-architecture)
- [Tech Stack](#-tech-stack)
- [Getting Started](#-getting-started)
- [API Documentation](#-api-documentation)
- [Project Structure](#-project-structure)
- [Configuration](#-configuration)
- [Development](#-development)
- [Testing](#-testing)
- [Docker](#-docker)

---

## 🎯 Overview

The Weather App BFF is a TypeScript-based Express.js server designed to:

- **Aggregate** data from multiple sources (OpenWeatherMap API)
- **Cache** responses to reduce external API calls
- **Transform** data to match frontend requirements
- **Secure** the application with rate limiting and CORS
- **Log** all requests and errors for monitoring
- **Prepare** for future integration with Java backend

---

## ✨ Features

### 🚀 Core Functionality
- **Weather Data Fetching**: Real-time weather information for any city
- **Intelligent Caching**: 5-minute cache to optimize API usage
- **Request Validation**: Input validation with Joi
- **Error Handling**: Comprehensive error management with detailed logging

### 🔒 Security & Performance
- **Rate Limiting**: 100 requests per 15 minutes per IP
- **CORS Protection**: Configured for Angular frontend only
- **Helmet.js**: Security headers enabled
- **Request Logging**: HTTP request logging with Morgan

### 📊 Monitoring & Debugging
- **Winston Logger**: Structured logging with multiple levels
- **Health Check Endpoint**: Service status monitoring
- **Request Tracking**: Full request/response cycle logging

---

## 🏗️ Architecture

```
┌─────────────┐      ┌──────────────┐      ┌─────────────────┐
│   Angular   │ ───► │  Node.js BFF │ ───► │ OpenWeatherMap  │
│  Frontend   │      │   (Express)  │      │      API        │
│ Port: 4200  │      │  Port: 3000  │      └─────────────────┘
└─────────────┘      └──────────────┘
                            │
                            ▼
                     ┌──────────────┐
                     │    Cache     │
                     │  (In-Memory) │
                     └──────────────┘
```

### Request Flow

1. **Angular** sends request to BFF
2. **BFF** checks cache
   - If cached: Return cached data
   - If not: Fetch from OpenWeatherMap API
3. **BFF** validates and transforms response
4. **BFF** caches response for 5 minutes
5. **BFF** returns data to Angular

---

## 🛠️ Tech Stack

### Core
- **Runtime:** Node.js 18.x
- **Language:** TypeScript 5.6
- **Framework:** Express.js 4.21

### Libraries
- **HTTP Client:** Axios 1.7
- **Validation:** Joi 17.13
- **Logging:** Winston 3.15 + Morgan 1.10
- **Security:** Helmet 8.0 + CORS 2.8
- **Rate Limiting:** express-rate-limit 7.4
- **Environment:** dotenv 16.4

### Development
- **Runtime:** ts-node 10.9
- **File Watcher:** nodemon 3.1
- **Container:** Docker + Docker Compose

---

## 🚀 Getting Started

### Prerequisites

- Docker and Docker Compose installed
- OpenWeatherMap API key ([Get one free here](https://openweathermap.org/api))

### Installation

#### Option 1: Using Docker (Recommended)

1. **Navigate to project root**
   ```bash
   cd weather-project
   ```

2. **Start the containers**
   ```bash
   docker compose up -d
   ```

3. **Access the BFF container**
   ```bash
   docker exec -it weather-app-bff sh
   ```

4. **The server is already running!**
   - BFF: http://localhost:3000
   - Angular: http://localhost:4200

#### Option 2: Local Development (Without Docker)

1. **Navigate to BFF directory**
   ```bash
   cd weather-app-bff
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Configure environment**
   ```bash
   cp .env.example .env
   # Edit .env and add your API key
   ```

4. **Run in development mode**
   ```bash
   npm run dev
   ```

5. **Build for production**
   ```bash
   npm run build
   npm start
   ```

---

## 📡 API Documentation

### Base URL
```
http://localhost:3000
```

### Endpoints

#### 1. Health Check

**GET** `/health`

Check if the service is running.

**Response:**
```json
{
  "status": "ok",
  "timestamp": "2025-10-24T10:00:00.000Z"
}
```

---

#### 2. Get Current Weather

**GET** `/api/weather/current`

Fetch current weather data for a specific city.

**Query Parameters:**

| Parameter | Type | Required | Description | Default |
|-----------|------|----------|-------------|---------|
| `city` | string | Yes | City name | - |
| `units` | string | No | Temperature unit (`metric` or `imperial`) | `metric` |

**Example Request:**
```bash
curl "http://localhost:3000/api/weather/current?city=London&units=metric"
```

**Success Response (200 OK):**
```json
{
  "success": true,
  "message": "Weather data retrieved successfully",
  "data": {
    "name": "London",
    "sys": {
      "country": "GB"
    },
    "main": {
      "temp": 15.5,
      "temp_min": 14.2,
      "temp_max": 17.1,
      "humidity": 72
    },
    "wind": {
      "speed": 5.5
    },
    "weather": [
      {
        "id": 801,
        "main": "Clouds",
        "description": "few clouds",
        "icon": "02d"
      }
    ]
  },
  "meta": {
    "cached": false
  },
  "timestamp": "2025-10-24T10:00:00.000Z"
}
```

**Error Response (400 Bad Request):**
```json
{
  "success": false,
  "message": "Validation error",
  "statusCode": 400,
  "details": [
    "\"city\" is required"
  ],
  "timestamp": "2025-10-24T10:00:00.000Z"
}
```

**Error Response (404 Not Found):**
```json
{
  "success": false,
  "message": "City \"InvalidCity\" not found",
  "statusCode": 500,
  "timestamp": "2025-10-24T10:00:00.000Z"
}
```

---

#### 3. Weather Service Health

**GET** `/api/weather/health`

Check the health of the weather service.

**Response:**
```json
{
  "success": true,
  "message": "Service is healthy",
  "data": {
    "status": "healthy",
    "timestamp": "2025-10-24T10:00:00.000Z",
    "uptime": 1234.56
  },
  "timestamp": "2025-10-24T10:00:00.000Z"
}
```

---

## 📁 Project Structure

```
weather-app-bff/
├── src/
│   ├── config/
│   │   ├── env.config.ts          # Environment configuration
│   │   └── logger.config.ts       # Winston logger setup
│   ├── controllers/
│   │   └── weather.controller.ts  # Request handlers
│   ├── middleware/
│   │   ├── error.middleware.ts    # Error handling
│   │   ├── logger.middleware.ts   # HTTP logging
│   │   └── validation.middleware.ts # Input validation
│   ├── routes/
│   │   ├── index.ts               # Route aggregator
│   │   └── weather.routes.ts      # Weather endpoints
│   ├── services/
│   │   ├── cache.service.ts       # In-memory cache
│   │   └── weather.service.ts     # Weather API client
│   ├── types/
│   │   └── weather.types.ts       # TypeScript interfaces
│   ├── utils/
│   │   └── api-response.util.ts   # Response formatter
│   ├── app.ts                     # Express app setup
│   └── server.ts                  # Server entry point
├── .env                           # Environment variables
├── .gitignore
├── package.json
├── tsconfig.json                  # TypeScript configuration
└── README.md
```

---

## ⚙️ Configuration

### Environment Variables

Create a `.env` file in the root directory:

```env
# Server Configuration
NODE_ENV=development
PORT=3000

# OpenWeatherMap API
WEATHER_API_KEY=your_api_key_here
WEATHER_API_URL=https://api.openweathermap.org/data/2.5

# CORS
ALLOWED_ORIGINS=http://localhost:4200

# Cache Configuration (in milliseconds)
CACHE_TTL=300000

# Rate Limiting
RATE_LIMIT_WINDOW=15
RATE_LIMIT_MAX=100
```

### Configuration Details

| Variable | Description | Default |
|----------|-------------|---------|
| `NODE_ENV` | Environment mode | `development` |
| `PORT` | Server port | `3000` |
| `WEATHER_API_KEY` | OpenWeatherMap API key | Required |
| `WEATHER_API_URL` | Weather API base URL | OpenWeatherMap v2.5 |
| `ALLOWED_ORIGINS` | CORS allowed origins (comma-separated) | `http://localhost:4200` |
| `CACHE_TTL` | Cache time-to-live in ms | `300000` (5 min) |
| `RATE_LIMIT_WINDOW` | Rate limit window in minutes | `15` |
| `RATE_LIMIT_MAX` | Max requests per window | `100` |

---

## 💻 Development

### Available Scripts

```json
{
  "dev": "nodemon --watch src --exec ts-node src/server.ts",
  "build": "tsc",
  "start": "node dist/server.js",
  "clean": "rm -rf dist"
}
```

### Running in Development Mode

```bash
npm run dev
```

This will:
- Start the server with `nodemon`
- Watch for file changes
- Auto-restart on changes
- Run with `ts-node` (no compilation needed)

### Building for Production

```bash
npm run build
npm start
```

This will:
- Compile TypeScript to JavaScript
- Output to `dist/` directory
- Run the compiled code

### Cleaning Build Files

```bash
npm run clean
```

---

## 🧪 Testing

### Manual Testing with cURL

**Health Check:**
```bash
curl http://localhost:3000/health
```

**Get Weather (Metric):**
```bash
curl "http://localhost:3000/api/weather/current?city=London"
```

**Get Weather (Imperial):**
```bash
curl "http://localhost:3000/api/weather/current?city=NewYork&units=imperial"
```

**Test Validation (Missing city):**
```bash
curl http://localhost:3000/api/weather/current
```

**Test Cache:**
```bash
# First request (cached: false)
curl "http://localhost:3000/api/weather/current?city=Tokyo"

# Second request within 5 minutes (cached: true)
curl "http://localhost:3000/api/weather/current?city=Tokyo"
```

### Testing in Browser

Open these URLs in your browser:
- http://localhost:3000/health
- http://localhost:3000/api/weather/current?city=London
- http://localhost:3000/api/weather/health

---

## 🐳 Docker

### Docker Setup

The BFF runs in a Docker container alongside the Angular frontend.

**Dockerfile.bff:**
```dockerfile
FROM node:18-alpine
WORKDIR /app
RUN npm install -g nodemon
EXPOSE 3000
CMD ["sh"]
```

**docker-compose.yml** (excerpt):
```yaml
services:
  bff-app:
    build:
      context: .
      dockerfile: Dockerfile.bff
    container_name: weather-app-bff
    ports:
      - "3000:3000"
    volumes:
      - ./weather-app-bff:/app
      - bff_node_modules:/app/node_modules
    working_dir: /app
    command: sh
    stdin_open: true
    tty: true
    networks:
      - weather-network
```

### Docker Commands

**Start containers:**
```bash
docker compose up -d
```

**Stop containers:**
```bash
docker compose down
```

**View logs:**
```bash
docker logs weather-app-bff -f
```

**Access container shell:**
```bash
docker exec -it weather-app-bff sh
```

**Restart container:**
```bash
docker restart weather-app-bff
```

**Rebuild containers:**
```bash
docker compose up -d --build
```

---

## 🔍 Logging

### Log Levels

The application uses Winston with the following log levels:

| Level | Description | Usage |
|-------|-------------|-------|
| `error` | Critical errors | System failures, unhandled exceptions |
| `warn` | Warning messages | Deprecated features, unusual situations |
| `info` | Informational | Server start, API calls, cache hits |
| `http` | HTTP requests | All incoming requests |
| `debug` | Debug information | Cache operations, detailed flow |

### Log Format

Console output (development):
```
2025-10-24 10:00:00 [info]: 🚀 BFF Server running on port 3000
2025-10-24 10:00:05 [info]: Fetching weather data for London from OpenWeatherMap API
2025-10-24 10:00:06 [debug]: Cache SET: weather:london:metric
```

---

## 🔐 Security Features

### Implemented Security Measures

1. **Helmet.js**
   - Sets secure HTTP headers
   - Prevents common vulnerabilities

2. **CORS Protection**
   - Only allows requests from Angular frontend
   - Credentials support enabled

3. **Rate Limiting**
   - 100 requests per 15 minutes per IP
   - Prevents DDoS attacks

4. **Input Validation**
   - Joi schema validation
   - Prevents injection attacks

5. **Error Handling**
   - No stack traces in production
   - Sanitized error messages

---

## 🚀 Future Enhancements

### Planned Features

- [ ] **Java Backend Integration**
  - Route requests to Java microservices
  - Fallback to external APIs

- [ ] **Redis Cache**
  - Replace in-memory cache
  - Distributed caching

- [ ] **Authentication**
  - JWT token validation
  - User session management

- [ ] **Database Integration**
  - Store user preferences
  - Weather history

- [ ] **WebSocket Support**
  - Real-time weather updates
  - Push notifications

- [ ] **API Documentation**
  - Swagger/OpenAPI integration
  - Interactive API explorer

- [ ] **Unit Tests**
  - Jest test suite
  - 80%+ code coverage

- [ ] **CI/CD Pipeline**
  - Automated testing
  - Docker image builds

---

## 📊 Performance

### Cache Strategy

- **TTL:** 5 minutes (300,000ms)
- **Storage:** In-memory Map
- **Cleanup:** Automatic interval-based cleanup
- **Hit Rate:** Logged for monitoring

### Rate Limiting

- **Window:** 15 minutes
- **Max Requests:** 100 per IP
- **Reset:** Automatic after window expires

---

## 🐛 Troubleshooting

### Common Issues

**Issue:** Cannot connect to BFF from Angular
```
Solution: Check CORS configuration in .env
Ensure ALLOWED_ORIGINS includes http://localhost:4200
```

**Issue:** API returns 401 Unauthorized
```
Solution: Verify WEATHER_API_KEY in .env
Get a valid key from openweathermap.org
```

**Issue:** Rate limit exceeded
```
Solution: Wait 15 minutes or increase RATE_LIMIT_MAX
For development, set RATE_LIMIT_MAX=1000
```

**Issue:** TypeScript compilation errors
```
Solution: Delete node_modules and reinstall
rm -rf node_modules package-lock.json
npm install
```

---

## 📄 License

This project is licensed under the MIT License.

---

## 👤 Author

**Camila Kfouri**

- Course: Udemy - Marcos Junior Passarella Naves
- Project Date: October 2025

---

## 🙏 Acknowledgments

- [OpenWeatherMap](https://openweathermap.org/) for the weather API
- [Express.js](https://expressjs.com/) for the web framework
- [TypeScript](https://www.typescriptlang.org/) for type safety
- [Winston](https://github.com/winstonjs/winston) for logging

---

## 📞 Support

For issues or questions:
1. Check the [Troubleshooting](#-troubleshooting) section
2. Review logs: `docker logs weather-app-bff`
3. Verify environment configuration in `.env`

---

<div align="center">
  Made with ❤️ and TypeScript
</div>
