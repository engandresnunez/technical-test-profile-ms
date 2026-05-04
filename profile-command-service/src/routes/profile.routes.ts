import { Router } from "express";
import {
  createProfileHandler,
  getProfilesHandler,
  getProfileByIdHandler,
  updateProfileByIdHandler,
  deleteProfileByIdHandler
} from "../controllers/profile.controller";
import { authMiddleware } from "../middlewares/auth.middleware";

/**
 * ============================================================
 *  ARCHIVO: profile.routes.ts (profile-command-service)
 * ============================================================
 *
 *  PROPÓSITO
 * Este archivo define las rutas HTTP relacionadas con la
 * gestión de perfiles dentro del microservicio Command.
 *
 * Expone los endpoints que permiten realizar operaciones CRUD
 * (Create, Read, Update, Delete) sobre perfiles.
 *
 * ------------------------------------------------------------
 *
 *  ¿QUÉ HACE ESTE ARCHIVO?
 *
 * - Define endpoints HTTP para perfiles
 * - Aplica middleware de autenticación JWT
 * - Conecta rutas con controladores correspondientes
 *
 * ------------------------------------------------------------
 *
 *  ¿CÓMO FUNCIONA?
 *
 * Se define un router de Express que expone endpoints como:
 *
 *  POST /api/create-profile
 *    → Crear un perfil
 *
 *  GET /api/profiles
 *    → Obtener todos los perfiles
 *
 *  GET /api/profiles/:id
 *    → Obtener perfil por ID
 *
 *  PUT /api/profiles/:id
 *    → Actualizar perfil
 *
 *  DELETE /api/profiles/:id
 *    → Eliminar perfil
 *
 * Flujo de ejecución:
 *
 * 1. El cliente realiza la petición HTTP
 *
 * 2. El middleware auth.middleware.ts:
 *    - Valida el JWT
 *    - Bloquea si el token es inválido
 *
 * 3. Si el token es válido:
 *    → Se ejecuta el controlador correspondiente
 *
 * 4. El controlador:
 *    - Valida datos
 *    - Llama al service layer
 *    - Emite eventos hacia Query Service
 *
 * ------------------------------------------------------------
 *
 *  SEGURIDAD
 *
 * Todas las rutas están protegidas mediante:
 *
 *  JWT (Bearer Token)
 *
 * Esto garantiza que solo clientes autenticados puedan:
 *
 * - Crear perfiles
 * - Modificar perfiles
 * - Eliminar perfiles
 *
 * ------------------------------------------------------------
 *
 *  RELACIÓN CON OTROS COMPONENTES
 *
 *  Middlewares:
 *    - auth.middleware.ts → validación JWT
 *
 *  Controladores:
 *    - profile.controller.ts → lógica de manejo de requests
 *
 *  Services:
 *    - profile.service.ts → lógica de negocio
 *
 *  Modelos:
 *    - profile.model.ts → persistencia en MongoDB
 *
 * ------------------------------------------------------------
 *
 *  CONTEXTO ARQUITECTÓNICO
 *
 * Este archivo pertenece a la capa de:
 *
 *  Routing (definición de endpoints)
 *
 * Su única responsabilidad es enrutar solicitudes HTTP,
 * sin contener lógica de negocio.
 *
 * ------------------------------------------------------------
 *
 *  NOTAS IMPORTANTES
 *
 * - No valida lógica de negocio (eso es del controller/service)
 * - No interactúa directamente con la base de datos
 * - Solo define el flujo:
 *
 *   Request → Middleware → Controller
 *
 * ============================================================
 */

const router = Router();

router.use(authMiddleware); // Proteccion de rutas

router.post("/create-profile", createProfileHandler);
router.get("/profiles", getProfilesHandler);
router.get("/profiles/:id", getProfileByIdHandler);
router.put("/profiles/:id", updateProfileByIdHandler);
router.delete("/profiles/:id", deleteProfileByIdHandler);


export default router;