import express from "express";
import dotenv from "dotenv";
import cors from "cors";
import helmet from "helmet";
import { connectDB } from "./config/db";
import profileRoutes from "./routes/profile.routes";
import authRoutes from "./routes/auth.routes";

/**
 * ============================================================
 *  ARCHIVO: server.ts (profile-command-service)
 * ============================================================
 *
 *  PROPÓSITO
 * Este archivo es el punto de entrada principal del microservicio
 * "profile-command-service". Su responsabilidad es:
 *
 * - Inicializar la aplicación Express
 * - Configurar middlewares globales
 * - Establecer la conexión a la base de datos (MongoDB)
 * - Registrar las rutas del sistema (Auth y Profile)
 * - Exponer un endpoint de salud (/health)
 * - Levantar el servidor HTTP en el puerto configurado
 *
 * ------------------------------------------------------------
 *
 *  ¿QUÉ HACE ESTE MICROSERVICIO?
 *
 * Este servicio pertenece al patrón Command dentro de una
 * arquitectura tipo CQRS simplificada.
 *
 * Su responsabilidad principal es:
 *
 *  Gestionar operaciones de escritura (CREATE, UPDATE, DELETE)
 * sobre perfiles.
 *
 *  Notificar al microservicio "profile-query-service"
 * cuando ocurre un cambio, mediante comunicación interna.
 *
 * ------------------------------------------------------------
 *
 *  ¿CÓMO FUNCIONA?
 *
 * 1. Se cargan variables de entorno usando dotenv
 *
 * 2. Se inicializa Express
 *
 * 3. Se configuran middlewares globales:
 *    - express.json(): para parsear JSON
 *    - cors(): permitir requests cross-origin
 *    - helmet(): agregar seguridad HTTP headers
 *
 * 4. Se establece la conexión a MongoDB mediante connectDB()
 *
 * 5. Se registran rutas:
 *
 *     Auth routes (/api)
 *    - Generación de token (JWT)
 *    - Protegidas por Basic Auth
 *
 *     Profile routes (/api)
 *    - Crear perfil
 *    - Actualizar perfil
 *    - Eliminar perfil
 *    - Requieren JWT
 *
 * 6. Se expone endpoint:
 *
 *    GET /health
 *    → Permite verificar si el servicio está activo
 *    → Utilizado en pruebas, Docker y Kubernetes
 *
 * 7. Se levanta el servidor en el puerto definido
 *
 * ------------------------------------------------------------
 *
 *  RELACIÓN CON OTROS COMPONENTES
 *
 * Este microservicio:
 *
 *  Se comunica con:
 *    - MongoDB → persistencia de datos
 *    - profile-query-service → vía HTTP interna
 *
 *  Depende de:
 *    - services/profile.service.ts → lógica de negocio
 *    - utils/queryServiceClient.ts → comunicación entre MS
 *
 *  Es consumido por:
 *    - Cliente (Postman / Frontend)
 *    - Nginx (HTTPS reverse proxy)
 *    - Kubernetes (Service + Deployment)
 *
 * ------------------------------------------------------------
 *
 *  CONTEXTO ARQUITECTÓNICO
 *
 * Este archivo representa la capa de:
 *
 *  Infraestructura / Entry Point
 *
 * dentro de una arquitectura en capas:
 *
 * Controller → Service → Model → DB
 *
 * ------------------------------------------------------------
 *
 *  NOTAS IMPORTANTES
 *
 * - No contiene lógica de negocio
 * - Solo orquesta la inicialización del sistema
 * - Mantiene separación de responsabilidades
 *
 * ============================================================
 */


dotenv.config();

const app = express();

app.use(express.json());
app.use(cors());
app.use(helmet());

// Database connection
connectDB();

// Auth routes
app.use("/api", authRoutes);

// Profile routes
app.use("/api", profileRoutes);

app.get("/health", (req, res) => {
  res.status(200).json({
    status: "ok",
    service: "profile-command-service"
  });
});

const PORT = process.env.PORT || 3000;

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});