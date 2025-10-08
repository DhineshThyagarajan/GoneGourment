# Gone Gourment Backend

Spring Boot 3 / Java 17 backend providing APIs to retrieve unavailable items per restaurant brand and location/city.

## Tech Stack
- Java 17
- Spring Boot 3 (Web, Data JPA, Validation)
- PostgreSQL (runtime) / H2 (tests)
- Maven
- OpenAPI via springdoc (`/v3/api-docs`, `/swagger-ui.html`)

## API Overview
Base URL: `http://localhost:8080`

### OpenAPI / Swagger UI
- JSON docs: `GET /v3/api-docs`
- UI: `GET /swagger-ui.html`

### Brand & Location Metadata
- `GET /api/brands` → list brands
- `GET /api/brands/{brandCode}/cities` → list distinct cities for brand
- `GET /api/brands/{brandCode}/locations?city={city}` → list locations for brand (optionally filtered by city)

### Unavailable Items
- `GET /api/unavailable/{brandCode}/city/{city}` → all unavailable items across brand-city
- `GET /api/unavailable/{brandCode}/location/{locationCode}` → unavailable items at a single location
- `POST /api/unavailable/{brandCode}/bulk` → body `{ "locationCodes": ["LOC1","LOC2"] }` returns aggregated list

### Error Shape (example)
```
{
  "timestamp": "2025-01-01T12:00:00Z",
  "status": 404,
  "error": "Not Found",
  "message": "Location not found...",
  "path": "/api/unavailable/TACOHUT/location/XYZ"
}
```

## Running Locally
1. Ensure PostgreSQL is running with a database named `gonegourment` and accessible credentials.
2. (Optional) Override credentials:
   - Set env vars `DB_USERNAME` / `DB_PASSWORD`
3. Run:
```
mvn spring-boot:run
```

Seed data loads automatically for non-`prod` profiles.

## Profiles
- Default: uses PostgreSQL, auto `ddl-auto=update`
- `test`: H2 in-memory

## CORS
Configure allowed origins in `application.yml` property `cors.allowed-origins` (comma-separated). Default allows all.

## Building & Testing
```
mvn clean verify
```

## Packaging
```
mvn clean package
java -jar target/gone-gourment-backend-0.0.1-SNAPSHOT.jar
```

## Notes
- Bulk endpoint limits to 500 location codes (validation).
- Add indexes to optimize lookups (see JPA entities).
- Swagger UI enabled for quick exploration.
