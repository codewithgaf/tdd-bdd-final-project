# Product Catalog API

A RESTful Product Catalog API built with **Node.js, Express.js, PostgreSQL, and Sequelize**. Developed as part of the IBM Skills Network TDD/BDD final project, this application demonstrates backend development, database integration, automated testing, and behavior-driven development.

## Project Overview

The Product Catalog API provides endpoints for managing products, retrieving product information, and filtering catalog entries. It also includes a browser-based product administration interface.

### Key Features

- Create, retrieve, update, and delete products.
- Search products by name.
- Filter products by category and availability.
- PostgreSQL database integration using Sequelize.
- Request validation using Joi.
- Security middleware using Helmet and CORS.
- Automated testing with Jest and Supertest.
- Browser acceptance testing with Cucumber and Selenium.

## Technology Stack

| Category | Technologies |
|---|---|
| Backend | Node.js, Express.js |
| Database | PostgreSQL |
| ORM | Sequelize |
| Validation | Joi |
| Testing | Jest, Supertest |
| BDD | Cucumber, Gherkin |
| Browser Automation | Selenium WebDriver |
| Middleware | Helmet, CORS, Morgan |
| Tools | Git, GitHub, npm |

## System Architecture

```mermaid
flowchart TB
    Client["Browser / API Client"]
    UI["Product Administration Interface"]
    Express["Express Application"]
    Middleware["Security, CORS, Logging, JSON"]
    Routes["Product API Routes"]
    Validation["Joi Validation"]
    Model["Sequelize Product Model"]
    Database[("PostgreSQL")]

    Client --> UI
    Client --> Express
    Express --> Middleware
    Middleware --> Routes
    Routes --> Validation
    Routes --> Model
    Model --> Database

    Jest["Jest + Supertest"]
    BDD["Cucumber + Selenium"]
    Jest --> Express
    BDD --> UI
```

## Getting Started

### Requirements

- Node.js 20+
- npm
- PostgreSQL
- Browser and Selenium WebDriver prerequisites for BDD tests

### Installation

Clone the repository:

```bash
git clone https://github.com/codewithgaf/tdd-bdd-final-project.git
cd tdd-bdd-final-project
```

Install dependencies:

```bash
npm install
```

Create your environment configuration:

```bash
cp .env.example .env
```

Configure your PostgreSQL connection in `.env`:

```env
PORT=8080
NODE_ENV=development
DATABASE_URL=postgresql://postgres:your_password@localhost:5432/postgres
TEST_DATABASE_URL=postgresql://postgres:your_password@localhost:5432/postgres_test
BASE_URL=http://localhost:8080
WAIT_SECONDS=5
LOG_LEVEL=info
```

Create the databases referenced by your connection strings before starting the application. Never commit your real `.env` file or database credentials.

### Run the Application

```bash
npm start
```

The application starts on:

- Web interface: http://localhost:8080
- API health check: http://localhost:8080/api/products/health

## API Endpoints

| Method | Endpoint | Description |
|---|---|---|
| GET | `/api/products/health` | Health check |
| POST | `/api/products` | Create a product |
| GET | `/api/products` | List and filter products |
| GET | `/api/products/:id` | Retrieve a product |
| PUT | `/api/products/:id` | Update a product |
| DELETE | `/api/products/:id` | Delete a product |

Supported filters:

- `name`
- `category`
- `availability`
- `available`

See [`docs/API.md`](docs/API.md) for detailed request and response examples.

## Testing

### Run Jest Tests

```bash
npm test
```

### Run BDD Tests

Start the application in one terminal:

```bash
npm start
```

Then run the BDD suite in another terminal:

```bash
npm run bdd
```

### Latest Reported Jest Results

The latest local run reported during development produced:

| Metric | Result |
|---|---:|
| Test Suites | 2 passed |
| Tests | 35 passed |
| Statement Coverage | 100% |
| Line Coverage | 100% |
| Function Coverage | 100% |
| Branch Coverage | 91.3% |

These are previously reported local results and should be reproduced against the current checkout. Branch coverage is below 95%; this project does not claim that every coverage metric exceeds 95%.

BDD results are still awaiting final verification.

## Product Data Model

| Field | Type |
|---|---|
| id | Integer |
| name | String |
| description | String |
| price | Decimal |
| available | Boolean |
| category | Enum |
| created_at | Timestamp |
| updated_at | Timestamp |

Supported categories:

`UNKNOWN`, `CLOTHS`, `FOOD`, `HOUSEWARES`, `AUTOMOTIVE`, `TOOLS`

## Project Structure

```text
.
├── features/
│   ├── products.feature
│   └── step_definitions/
├── public/
├── src/
│   ├── database/
│   ├── middleware/
│   ├── models/
│   ├── routes/
│   └── app.js
├── tests/
│   ├── models/
│   ├── routes/
│   └── setup.js
├── docs/
│   └── API.md
├── .env.example
└── package.json
```

## Skills Demonstrated

- RESTful API development
- Relational database design
- Object-relational mapping
- Test-Driven Development
- Behavior-Driven Development
- Automated unit and integration testing
- Browser automation
- Input validation and error handling
- Git and GitHub version control

## Future Improvements

- Add GitHub Actions CI/CD automation.
- Improve branch coverage.
- Add OpenAPI/Swagger documentation.
- Add reproducible database seeding.
- Include verified application and testing screenshots.

## Author

**Gafour Panolong**

GitHub: https://github.com/codewithgaf

Repository: https://github.com/codewithgaf/tdd-bdd-final-project

---

Part of my ongoing full-stack software engineering learning journey.
