import { Router } from "express";
import { profileEventHandler } from "../controllers/internal.controller";
import { authMiddleware } from "../middlewares/auth.middleware";

/**
 * ============================================================
 *  ARCHIVO: internal.routes.ts (profile-query-service)
 * ============================================================
 *
 *  PROPÓSITO
 * Este archivo define las rutas internas del microservicio
 * "profile-query-service", específicamente aquellas destinadas
 * a la comunicación entre microservicios.
 *
 * Su función principal es exponer el endpoint que permite
 * recibir eventos enviados por el "profile-command-service".
 *
 * ------------------------------------------------------------
 *
 *  ¿QUÉ HACE ESTE ARCHIVO?
 *
 * - Define endpoints internos (no públicos)
 * - Aplica middleware de autenticación
 * - Conecta rutas con el controlador de eventos
 *
 * ------------------------------------------------------------
 *
 *  ¿CÓMO FUNCIONA?
 *
 * Se define un router de Express que expone:
 *
 *  POST /api/internal/profile-events
 *
 * Flujo de ejecución:
 *
 * 1. El Command Service envía un evento HTTP
 *
 * 2. El middleware de autenticación:
 *    - Valida JWT
 *    - Verifica API Key y Secret
 *
 * 3. Si la validación es exitosa:
 *    → Se ejecuta internal.controller.ts
 *
 * 4. El controlador:
 *    - Procesa el evento
 *    - Actualiza o sincroniza datos
 *    - Registra el evento en base de datos
 *
 * ------------------------------------------------------------
 *
 *  SEGURIDAD
 *
 * Este endpoint NO es público.
 *
 * Está protegido mediante:
 *
 * - JWT (Bearer Token)
 * - API Key + API Secret
 *
 * Solo debe ser consumido por:
 *
 *  profile-command-service
 *
 * ------------------------------------------------------------
 *
 *  RELACIÓN CON OTROS COMPONENTES
 *
 *  Controladores:
 *    - controllers/internal.controller.ts
 *
 *  Middlewares:
 *    - auth.middleware.ts
 *
 *  Consumidor:
 *    - profile-command-service (queryServiceClient.ts)
 *
 * ------------------------------------------------------------
 *
 *  CONTEXTO ARQUITECTÓNICO
 *
 * Este archivo pertenece a la capa de:
 *
 *  Routing (endpoints internos)
 *
 * Forma parte del sistema de comunicación entre microservicios.
 *
 * ------------------------------------------------------------
 *
 *  NOTAS IMPORTANTES
 *
 * - Este endpoint no debe exponerse públicamente
 * - No contiene lógica de negocio
 * - Solo enruta eventos hacia el controlador
 *
 * - En arquitecturas más avanzadas:
 *   - Este endpoint sería reemplazado por un message broker
 *
 * ============================================================
 */

const router = Router();

router.use(authMiddleware);

router.post("/internal/profile-events", profileEventHandler);

export default router;