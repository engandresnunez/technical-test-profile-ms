# Sistema de Microservicios para Gestión de Perfiles

## 1. Descripción general

Este proyecto implementa una solución basada en microservicios para la gestión de perfiles de personas. La arquitectura separa las responsabilidades de escritura y lectura utilizando un enfoque inspirado en el patrón **CQRS (Command Query Responsibility Segregation)**.

El sistema está compuesto por dos microservicios principales:

1. **profile-command-service**  
   Servicio responsable de las operaciones de escritura:
   - Crear perfiles
   - Actualizar perfiles
   - Eliminar perfiles
   - Generar tokens de autenticación
   - Emitir eventos hacia el servicio de consulta

2. **profile-query-service**  
   Servicio responsable de las operaciones de lectura:
   - Consultar perfiles
   - Consultar un perfil por ID
   - Recibir eventos internos emitidos por el Command Service

La solución utiliza **TypeScript**, **Node.js**, **Express**, **MongoDB**, **Docker**, **Kubernetes**, **JWT**, **Basic Auth**, **API Key / API Secret** y **Nginx como reverse proxy HTTPS con TLS 1.2+**.

---

## 2. Objetivo técnico

El objetivo principal es cumplir con los requerimientos de una prueba técnica basada en microservicios:

- Crear dos microservicios independientes.
- Uno orientado a consulta de perfiles.
- Otro orientado a operaciones CRUD.
- Implementar comunicación segura entre ambos servicios.
- Usar TypeScript.
- Usar MongoDB.
- Contenerizar con Docker.
- Desplegar en Kubernetes.
- Soportar HTTPS / TLS 1.2 o superior.
- Implementar Basic Auth.
- Documentar claramente la arquitectura y ejecución.

---

## 3. Arquitectura general

```text
Cliente / Postman
      |
      v
Nginx HTTPS Gateway (TLS 1.2+)
      |
      v
profile-command-service
      |
      | Evento HTTP interno
      v
profile-query-service
      |
      v
MongoDB
```

---

## 4. Microservicios

### 4.1 profile-command-service

Responsable de las operaciones de escritura sobre perfiles.

Funciones principales:

- Crear perfil.
- Actualizar perfil.
- Eliminar perfil.
- Generar token JWT.
- Proteger la generación del token con Basic Auth.
- Proteger endpoints de negocio con JWT + API Key + API Secret.
- Notificar eventos al Query Service.

Puerto local:

```text
3000
```

---

### 4.2 profile-query-service

Responsable de las operaciones de lectura.

Funciones principales:

- Consultar perfiles.
- Consultar perfil por ID.
- Recibir eventos internos desde Command Service.
- Registrar eventos recibidos.
- Proteger endpoints con JWT + API Key + API Secret.

Puerto local:

```text
3001
```

---

## 5. Modelo de comunicación entre microservicios

El sistema implementa una comunicación interna basada en eventos HTTP.

Cuando el `profile-command-service` realiza una operación de escritura, emite un evento hacia el `profile-query-service`.

Eventos soportados:

```text
PROFILE_CREATED
PROFILE_UPDATED
PROFILE_DELETED
```

Endpoint interno receptor:

```text
POST /api/internal/profile-events
```

Este diseño permite simular un flujo event-driven sin introducir complejidad adicional como Kafka, RabbitMQ o Azure Service Bus.

---

## 6. Seguridad

La solución implementa varias capas de seguridad.

### 6.1 Basic Auth

El endpoint de generación de token está protegido con Basic Auth.

Endpoint:

```text
POST /api/auth/token
```

El cliente debe enviar:

```text
username: profile-client
password: profile-basic-secret
```

Este mecanismo evita que cualquier consumidor pueda generar tokens sin credenciales válidas.

---

### 6.2 API Key + API Secret

Además de Basic Auth, la generación de token valida un par de llaves:

```json
{
  "apiKey": "profile-public-key",
  "apiSecret": "profile-private-secret"
}
```

Estas llaves también se utilizan en los endpoints protegidos para validar que el consumidor esté autorizado.

---

### 6.3 JWT

Luego de autenticarse correctamente, el cliente recibe un token JWT.

Los endpoints protegidos deben consumirlo con:

```text
Authorization: Bearer <token>
```

---

### 6.4 HTTPS / TLS 1.2+

El soporte HTTPS se implementa usando **Nginx como reverse proxy**.

Decisión técnica:

- Los microservicios se mantienen corriendo por HTTP internamente.
- Nginx termina TLS en la capa de entrada.

El gateway HTTPS soporta:

```text
TLSv1.2
TLSv1.3
```

---

## 7. Estructura del proyecto

```text
technical-test-profile-ms/
│
├── profile-command-service/
│   ├── src/
│   │   ├── config/
│   │   ├── controllers/
│   │   ├── middlewares/
│   │   ├── models/
│   │   ├── routes/
│   │   ├── services/
│   │   ├── utils/
│   │   └── server.ts
│   ├── Dockerfile
│   ├── .dockerignore
│   ├── package.json
│   └── tsconfig.json
│
├── profile-query-service/
│   ├── src/
│   │   ├── config/
│   │   ├── controllers/
│   │   ├── middlewares/
│   │   ├── models/
│   │   ├── routes/
│   │   ├── services/
│   │   └── server.ts
│   ├── Dockerfile
│   ├── .dockerignore
│   ├── package.json
│   └── tsconfig.json
│
├── infra/
│   └── nginx/
│       └── local/
│           └── nginx.conf
│
├── k8s/
│   ├── mongo.yaml
│   ├── command.yaml
│   ├── query.yaml
│   └── gateway.yaml
│
├── docker-compose.yml
├── .gitignore
└── README.md
```

---

## 8. Requisitos previos

Para ejecutar el proyecto se requiere:

- Node.js
- npm
- Docker Desktop
- Kubernetes habilitado en Docker Desktop
- kubectl
- Postman o herramienta similar para pruebas HTTP

---

## 9. Variables de entorno

### 9.1 profile-command-service

Archivo:

```text
profile-command-service/.env
```

Ejemplo:

```env
PORT=3000
MONGO_URI=mongodb://admin:admin@localhost:27017/profile-db?authSource=admin

JWT_SECRET=profile_service_secret_key
API_KEY=profile-public-key
API_SECRET=profile-private-secret

BASIC_AUTH_USERNAME=profile-client
BASIC_AUTH_PASSWORD=profile-basic-secret

QUERY_SERVICE_URL=http://localhost:3001/api
```

---

### 9.2 profile-query-service

Archivo:

```text
profile-query-service/.env
```

Ejemplo:

```env
PORT=3001
MONGO_URI=mongodb://admin:admin@localhost:27017/profile-db?authSource=admin

JWT_SECRET=profile_service_secret_key
API_KEY=profile-public-key
API_SECRET=profile-private-secret
```

---

## 10. Ejecución local para desarrollo

### 10.1 Iniciar MongoDB en Docker

```powershell
docker start mongodb-test
```

Si el contenedor no existe:

```powershell
docker run -d `
  --name mongodb-test `
  -p 27017:27017 `
  -e MONGO_INITDB_ROOT_USERNAME=admin `
  -e MONGO_INITDB_ROOT_PASSWORD=admin `
  mongo:6
```

Validar:

```powershell
docker ps
```

---

### 10.2 Ejecutar profile-command-service

```powershell
cd D:\Projects\technical-test-profile-ms\profile-command-service
npm run dev
```

Validar:

```text
http://localhost:3000/health
```

---

### 10.3 Ejecutar profile-query-service

En otra terminal:

```powershell
cd D:\Projects\technical-test-profile-ms\profile-query-service
npm run dev
```

Validar:

```text
http://localhost:3001/health
```

---

## 11. Ejecución local con HTTPS

### 11.1 Generar certificados locales

Los certificados no se incluyen en el repositorio por razones de seguridad.

Crear carpeta:

```powershell
mkdir certs
```

Generar certificado auto-firmado:

```powershell
docker run --rm -v "${PWD}\certs:/certs" alpine/openssl req -x509 -nodes -days 365 -newkey rsa:2048 -keyout /certs/local.key -out /certs/local.crt -subj "/CN=localhost" -addext "subjectAltName=DNS:localhost,IP:127.0.0.1"
```

Esto genera:

```text
certs/local.crt
certs/local.key
```

---

### 11.2 Ejecutar Nginx HTTPS local

Desde la raíz del proyecto:

```powershell
docker run --rm `
  --name profile-https-gateway `
  -p 3443:443 `
  -v "${PWD}\infra\nginx\local\nginx.conf:/etc/nginx/nginx.conf:ro" `
  -v "${PWD}\certs:/etc/nginx/certs:ro" `
  nginx:alpine
```

Validar:

```text
https://localhost:3443/command/health
https://localhost:3443/query/health
```

En Postman, para certificados auto-firmados, desactivar temporalmente:

```text
Settings → SSL certificate verification → OFF
```

---

## 12. Ejecución con Docker Compose

Desde la raíz del proyecto:

```powershell
cd D:\Projects\technical-test-profile-ms
docker compose up -d --build
```

Validar contenedores:

```powershell
docker compose ps
```

Validar servicios:

```text
http://localhost:3000/health
http://localhost:3001/health
```

Detener:

```powershell
docker compose down
```

---

## 13. Ejecución con Kubernetes

### 13.1 Verificar Kubernetes

```powershell
kubectl get nodes
```

Resultado esperado:

```text
docker-desktop   Ready
```

---

### 13.2 Aplicar manifiestos

Desde la raíz:

```powershell
kubectl apply -f k8s/
```

Validar:

```powershell
kubectl get pods
kubectl get services
```

---

### 13.3 Crear secret TLS

Primero asegúrese de tener certificados locales en la carpeta `certs`.

Crear secret:

```powershell
kubectl create secret tls local-tls-secret `
  --cert=certs/local.crt `
  --key=certs/local.key
```

Si ya existe:

```powershell
kubectl delete secret local-tls-secret
```

y volver a crearlo.

---

### 13.4 Acceso vía port-forward

En entorno local con Docker Desktop, NodePort puede no exponerse correctamente hacia `localhost`.

Por eso se recomienda usar `port-forward` para pruebas locales:

```powershell
kubectl port-forward service/nginx-gateway 3443:443
```

Validar:

```text
https://localhost:3443/command/health
https://localhost:3443/query/health
```

---

### 13.5 Ver logs de Query Service

Para validar recepción de eventos:

```powershell
kubectl logs -f deployment/profile-query
```

---

### 13.6 Detener Kubernetes del proyecto

```powershell
kubectl delete -f k8s/
```

Validar:

```powershell
kubectl get pods
kubectl get services
```

---

## 14. Endpoints principales

### 14.1 Health Checks

Command:

```http
GET /health
```

Query:

```http
GET /health
```

---

### 14.2 Autenticación

```http
POST /api/auth/token
```

Basic Auth:

```text
username: profile-client
password: profile-basic-secret
```

Body:

```json
{
  "apiKey": "profile-public-key",
  "apiSecret": "profile-private-secret"
}
```

Respuesta esperada:

```json
{
  "message": "Token generated successfully",
  "token": "<jwt-token>"
}
```

---

### 14.3 Crear perfil

```http
POST /api/create-profile
```

Headers:

```text
Authorization: Bearer <token>
x-api-key: profile-public-key
x-api-secret: profile-private-secret
Content-Type: application/json
```

Body:

```json
{
  "name": "Andres",
  "lastName": "Nunez",
  "cellphone": "8090000000",
  "email": "andres@test.com",
  "address": "Santo Domingo"
}
```

---

### 14.4 Obtener perfiles

```http
GET /api/profiles?page=1&limit=5
```

Headers:

```text
Authorization: Bearer <token>
x-api-key: profile-public-key
x-api-secret: profile-private-secret
```

---

### 14.5 Obtener perfil por ID

```http
GET /api/profiles/:id
```

---

### 14.6 Actualizar perfil

```http
PUT /api/profiles/:id
```

Body:

```json
{
  "cellphone": "8091112222",
  "address": "Santo Domingo Este"
}
```

---

### 14.7 Eliminar perfil

```http
DELETE /api/profiles/:id
```

---

### 14.8 Endpoint interno de eventos

```http
POST /api/internal/profile-events
```

Este endpoint es consumido por el Command Service.

Ejemplo de evento:

```json
{
  "eventType": "PROFILE_CREATED",
  "profileId": "mongo-object-id",
  "sourceService": "profile-command-service"
}
```

---

## 15. Flujo de prueba recomendado

### 15.1 Generar token

```http
POST /api/auth/token
```

### 15.2 Crear perfil

```http
POST /api/create-profile
```

### 15.3 Validar evento en Query

En consola:

```powershell
kubectl logs -f deployment/profile-query
```

Debe aparecer:

```text
PROFILE_CREATED
```

### 15.4 Consultar perfiles

```http
GET /api/profiles?page=1&limit=5
```

---

## 16. Decisiones técnicas

### 16.1 ¿Por qué CQRS?

Separa responsabilidades de lectura y escritura. Esto facilita escalabilidad, mantenibilidad y evolución independiente de cada microservicio.

---

### 16.2 ¿Por qué comunicación por eventos HTTP?

Permite demostrar interacción entre microservicios sin introducir complejidad innecesaria como message brokers. Es una versión simple de un flujo event-driven.

---

### 16.3 ¿Por qué Nginx para HTTPS?

TLS se resuelve en la capa de entrada. Esto evita que cada microservicio tenga que gestionar certificados directamente y se alinea con prácticas comunes en entornos Kubernetes.

---

### 16.4 ¿Por qué no subir certificados al repositorio?

El archivo `.key` es una clave privada y debe tratarse como secreto. Subirlo a GitHub sería una mala práctica de seguridad.

---

### 16.5 ¿Por qué port-forward en Kubernetes local?

En Docker Desktop para Windows, NodePort puede no mapearse correctamente a `localhost`. `kubectl port-forward` permite validar los servicios de forma directa y confiable.

---

## 17. Control de versiones

El proyecto fue desarrollado con commits separados por unidad funcional:

- Inicialización de microservicios.
- CRUD de perfiles.
- Validaciones.
- Seguridad.
- Comunicación entre microservicios.
- Docker.
- Kubernetes.
- HTTPS / TLS.
- Documentación de código.

Esto permite trazabilidad clara y facilita revisión técnica.

---

## 18. Consideraciones de producción

En un entorno productivo se podrían mejorar los siguientes puntos:

- Reemplazar comunicación HTTP de eventos por un message broker.
- Usar Kubernetes Secrets para todas las credenciales.
- Usar certificados emitidos por una CA confiable.
- Implementar observabilidad con logs estructurados.
- Agregar pruebas unitarias e integración.
- Separar bases de datos por microservicio.
- Implementar rate limiting.
- Agregar control de roles y permisos.

---

## 19. Autor

**Andrés Núñez**  
Software Engineer  
Santo Domingo, República Dominicana