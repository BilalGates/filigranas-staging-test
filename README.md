# filigranas-staging-test

Repositorio público de ensayo sin datos sensibles para la certificación H4 de Filigranas (Dokploy `T67`–`T74`, GitHub CI y recorrido completo).

- `GET /health` → `200 OK` (`{"status":"ok","version":...,"sha":...}`)
- `GET /version` → versión, SHA y presencia booleana de variables de entorno de ensayo (nunca valores).
- Soporta despliegue como **Application** (`Dockerfile`) y **Compose** (`docker-compose.yml`).
