import { Router } from "express";
import { getProfilesHandler, getProfileByIdHandler } from "../controllers/profile.controller";
import { authMiddleware } from "../middlewares/auth.middleware";

/**
 * ============================================================
 *  ARCHIVO: profile.routes.ts (profile-query-service)
 * ============================================================
 *
 *  PROPÓSITO
 * Este archivo define las rutas HTTP para la consulta de perfiles
 * dentro del microservicio "profile-query-service".
 *
 * Expone endpoints que permiten obtener información sin modificar
 * el estado del sistema.
 *
 * ------------------------------------------------------------
 *
 *  ¿QUÉ HACE ESTE ARCHIVO?
 *
 * - Define endpoints de lectura (Query)
 * - Aplica middleware de autenticación JWT
 * - Conecta las rutas con el controlador de perfiles
 *
 * ------------------------------------------------------------
 *
 *  ¿CÓMO FUNCIONA?
 *
 * Se define un router de Express que expone:
 *
 *  GET /api/profiles
 *    → Obtiene todos los perfiles
 *
 *  GET /api/profiles/:id
 *    → Obtiene un perfil específico por ID
 *
 * Flujo de ejecución:
 *
 * 1. El cliente realiza una solicitud HTTP
 *
 * 2. El middleware auth.middleware.ts:
 *    - Valida el token JWT
 *    - Bloquea el acceso si es inválido
 *
 * 3. Si es válido:
 *    → Se ejecuta profile.controller.ts
 *
 * 4. El controlador:
 *    - Consulta el service layer
 *    - Retorna la información al cliente
 *
 * ------------------------------------------------------------
 *
 *  SEGURIDAD
 *
 * Todas las rutas están protegidas mediante:
 *
 *  JWT (Bearer Token)
 *
 * Esto garantiza que solo clientes autenticados puedan acceder
 * a la información de perfiles.
 *
 * ------------------------------------------------------------
 *
 *  RELACIÓN CON OTROS COMPONENTES
 *
 * ➤ Middlewares:
 *    - auth.middleware.ts → validación JWT
 *
 * ➤ Controladores:
 *    - controllers/profile.controller.ts
 *
 * ➤ Services:
 *    - services/profile.service.ts
 *
 * ➤ Modelos:
 *    - models/profile.model.ts
 *
 * ------------------------------------------------------------
 *
 *  CONTEXTO ARQUITECTÓNICO
 *
 * Este archivo pertenece a la capa de:
 *
 *  Routing (definición de endpoints)
 *
 * Forma parte del microservicio Query dentro de una arquitectura CQRS.
 *
 * ------------------------------------------------------------
 *
 *  NOTAS IMPORTANTES
 *
 * - No contiene lógica de negocio
 * - No interactúa directamente con la base de datos
 * - Solo enruta solicitudes hacia el controlador
 *
 * - Este servicio no realiza escrituras
 *
 * ============================================================
 */

const router = Router();

// Seguridad aplicada
router.use(authMiddleware);

router.get("/profiles", getProfilesHandler);
router.get("/profiles/:id", getProfileByIdHandler);

export default router;