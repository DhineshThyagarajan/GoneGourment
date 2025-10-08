# Gone Gourment (Monorepo)

This repository contains two separate projects:
- `backend/` – Spring Boot (Java 17) REST API providing unavailable menu items for restaurant brands & locations.
- `frontend/` – React + Vite + TypeScript UI consuming the backend APIs.

## High-Level Architecture
```
[Frontend SPA]  -->  [Backend REST API]  -->  [PostgreSQL]
                                 ^
                               (JPA)
```
The backend exposes endpoints to:
- Enumerate brands, cities, and locations.
- Retrieve unavailable items by location, by city (across all locations in that city), or in bulk for multiple location codes.

The frontend offers user flows to:
1. Select a brand.
2. Select a city (filtered by brand).
3. Fetch and view unavailable items with a client-side search filter.

## Backend Overview
Directory: `backend/`

Key Endpoints:
- `GET /api/brands`
- `GET /api/brands/{brandCode}/cities`
- `GET /api/brands/{brandCode}/locations?city=CityName`
- `GET /api/unavailable/{brandCode}/city/{city}`
- `GET /api/unavailable/{brandCode}/location/{locationCode}`
- `POST /api/unavailable/{brandCode}/bulk`  body: `{ "locationCodes": ["LOC1","LOC2"] }`

Tech:
- Java 17, Spring Boot 3, Spring Data JPA, PostgreSQL (H2 for tests), Maven

### Running the Backend
Prerequisites: PostgreSQL database `gonegourment` (or override via env vars `DB_USERNAME`, `DB_PASSWORD`).

Install dependencies & run (if Maven installed):
```
cd backend
mvn spring-boot:run
```
Then API base URL: `http://localhost:8080`

If you do not have Maven installed, either:
- Install Maven (recommended), or
- Add the Maven Wrapper by installing Maven once and running: `mvn -N wrapper` (not yet included here to avoid committing binary JARs).

### Tests
```
cd backend
mvn clean test
```
Tests use H2 in PostgreSQL compatibility mode and seed demo data (non-prod profile).

## Frontend Overview
Directory: `frontend/`

Tech:
- React 18, TypeScript, Vite, Axios

Environment Variable (optional):
- `VITE_API_BASE_URL` (defaults to `http://localhost:8080`)

### Running the Frontend
```
cd frontend
npm install
npm run dev
```
Open: http://localhost:5173

### Production Build
```
npm run build
npm run preview
```

## Data Model (Simplified)
- `RestaurantBrand (id, code, name)`
- `Location (id, brand_id, city, name, locationCode)`
- `UnavailableItem (id, location_id, itemCode, itemName, reason, reportedAt)`

## CORS
Configured in backend (`CorsConfig`) with property: `cors.allowed-origins` (comma-separated). Defaults to `*` for local dev.

## Validation & Limits
- Bulk request capped at 500 location codes (`@Size(max=500)`).
- Bulk request requires non-empty list (`@NotEmpty`).

## Error Response Format (Example)
```
{
  "timestamp": "2025-10-08T10:20:00Z",
  "status": 404,
  "error": "Not Found",
  "message": "Location not found for brand: TACOHUT location: XYZ",
  "path": "/api/unavailable/TACOHUT/location/XYZ"
}
```

## Current Status / Quality Gate Notes
- Backend code scaffolded with entities, repositories, services, controllers, exception handling, seed data, and integration tests.
- Tests not executed in this environment because Maven is not installed (`mvn: command not found` in shell). Locally with Maven they should run green.
- Frontend scaffolding complete; not yet linted/run here (Node tooling not invoked). Install Node 18+ and run `npm run dev` to verify.

## Suggested Next Enhancements
1. Frontend multi-location selector using bulk endpoint.
2. Add pagination or virtual scrolling for large result sets.
3. Introduce caching headers / ETags for metadata endpoints.
4. Add OpenAPI (Swagger) documentation via `springdoc-openapi`.
5. Add Vitest + React Testing Library for UI tests.
6. Add Docker Compose for one-command local spin-up (Postgres + backend + frontend).

## Quick Troubleshooting
- 404 on city fetch: Confirm brand code matches seeded sample (`TACOHUT`, `PIZZAPAL`).
- CORS error: Set `cors.allowed-origins` to `http://localhost:5173` explicitly.
- Empty results: Seed data only loads in non-`prod` profiles; ensure you did not set `spring.profiles.active=prod`.

## Licensing / Attribution
Sample code provided for demonstration; adapt and extend as needed.

