import express from "express";
import dotenv from "dotenv";
import cors from "cors";
import helmet from "helmet";
import { connectDB } from "./config/db";
import profileRoutes from "./routes/profile.routes";
import internalRoutes from "./routes/internal.routes";

/**
 * ============================================================
 *  ARCHIVO: server.ts (profile-query-service)
 * ============================================================
 *
 *  PROPÓSITO
 * Este archivo es el punto de entrada principal del microservicio
 * "profile-query-service".
 *
 * Su responsabilidad es inicializar la aplicación Express,
 * configurar middlewares globales, conectar con MongoDB,
 * registrar las rutas de consulta y exponer un endpoint de salud.
 *
 * ------------------------------------------------------------
 *
 *  ¿QUÉ HACE ESTE MICROSERVICIO?
 *
 * Este servicio representa la parte Query dentro de una
 * arquitectura tipo CQRS simplificada.
 *
 * Su responsabilidad principal es:
 *
 *  Atender operaciones de lectura sobre perfiles.
 *
 * Además, recibe eventos internos enviados por el
 * "profile-command-service" cuando ocurre una operación de
 * escritura como:
 *
 * - PROFILE_CREATED
 * - PROFILE_UPDATED
 * - PROFILE_DELETED
 *
 * ------------------------------------------------------------
 *
 *  ¿CÓMO FUNCIONA?
 *
 * 1. Carga variables de entorno con dotenv.
 *
 * 2. Inicializa Express.
 *
 * 3. Configura middlewares globales:
 *    - express.json(): permite recibir requests JSON.
 *    - cors(): habilita solicitudes cross-origin.
 *    - helmet(): agrega headers básicos de seguridad.
 *
 * 4. Establece conexión con MongoDB mediante connectDB().
 *
 * 5. Registra rutas principales:
 *
 *     Profile routes:
 *    - GET /api/profiles
 *    - GET /api/profiles/:id
 *
 *     Internal routes:
 *    - POST /api/internal/profile-events
 *
 * 6. Expone:
 *
 *    GET /health
 *
 *    Este endpoint se usa para validar que el servicio esté
 *    activo localmente, en Docker y en Kubernetes.
 *
 * 7. Levanta el servidor en el puerto configurado.
 *
 * ------------------------------------------------------------
 *
 *  RELACIÓN CON OTROS COMPONENTES
 *
 * Este microservicio:
 *
 *  Lee datos desde:
 *    - MongoDB
 *
 *  Recibe eventos desde:
 *    - profile-command-service
 *
 *  Expone endpoints a:
 *    - Cliente externo / Postman
 *    - Nginx HTTPS Gateway
 *    - Kubernetes Service
 *
 *  Depende de:
 *    - config/db.ts
 *    - routes/profile.routes.ts
 *    - routes/internal.routes.ts
 *
 * ------------------------------------------------------------
 *
 *  CONTEXTO ARQUITECTÓNICO
 *
 * Este archivo pertenece a la capa de:
 *
 *  Infraestructura / Entry Point
 *
 * No contiene lógica de negocio. Solo orquesta la inicialización
 * del microservicio.
 *
 * ------------------------------------------------------------
 *
 *  NOTAS IMPORTANTES
 *
 * - Este servicio no modifica perfiles directamente.
 * - Las escrituras pertenecen al profile-command-service.
 * - Su función principal es optimizar y separar las consultas.
 * - La comunicación interna se realiza mediante eventos HTTP.
 *
 * ============================================================
 */

dotenv.config();

const app = express();

app.use(express.json());
app.use(cors());
app.use(helmet());

connectDB();

app.use("/api", profileRoutes);
app.use("/api", internalRoutes);

app.get("/health", (req, res) => {
  res.status(200).json({
    status: "ok",
    service: "profile-query-service"
  });
});

const PORT = process.env.PORT || 3001;

app.listen(PORT, () => {
  console.log(`Profile Query Service running on port ${PORT}`);
});