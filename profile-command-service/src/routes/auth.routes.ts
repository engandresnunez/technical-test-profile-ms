import { Router } from "express";
import { generateTokenHandler } from "../controllers/auth.controller";
import { basicAuthMiddleware } from "../middlewares/basicAuth.middleware";

/**
 * ============================================================
 *  ARCHIVO: auth.routes.ts (profile-command-service)
 * ============================================================
 *
 *  PROPÓSITO
 * Este archivo define las rutas relacionadas con autenticación
 * dentro del microservicio "profile-command-service".
 *
 * Su responsabilidad principal es exponer el endpoint que permite
 * generar tokens JWT válidos para consumir las rutas protegidas
 * del sistema.
 *
 * ------------------------------------------------------------
 *
 *  ¿QUÉ HACE ESTE ARCHIVO?
 *
 * - Define las rutas HTTP relacionadas con autenticación
 * - Aplica el middleware de seguridad Basic Auth
 * - Conecta la ruta con su controlador correspondiente
 *
 * ------------------------------------------------------------
 *
 *  ¿CÓMO FUNCIONA?
 *
 * Se define un router de Express que expone:
 *
 *  POST /api/auth/token
 *
 * Flujo de ejecución:
 *
 * 1. El cliente envía credenciales vía Basic Auth
 *    (username + password en headers)
 *
 * 2. El middleware basicAuthMiddleware:
 *    - Valida las credenciales contra variables de entorno
 *    - Bloquea el acceso si son inválidas (401)
 *
 * 3. Si las credenciales son válidas:
 *    → Se ejecuta authController.generateToken
 *
 * 4. El controlador:
 *    - Genera un JWT firmado
 *    - Devuelve el token al cliente
 *
 * ------------------------------------------------------------
 *
 *  IMPORTANCIA DE BASIC AUTH AQUÍ
 *
 * Este endpoint está protegido con Basic Auth porque:
 *
 * - Es el punto de entrada al sistema
 * - Evita generación de tokens por usuarios no autorizados
 * - Simula un esquema de autenticación cliente-servidor
 *
 * ------------------------------------------------------------
 *
 *  RELACIÓN CON OTROS COMPONENTES
 *
 *  Middlewares:
 *    - basicAuth.middleware.ts → validación de credenciales
 *
 *  Controladores:
 *    - auth.controller.ts → generación del JWT
 *
 *  Consumidores:
 *    - Postman / cliente externo
 *    - Sistemas que necesiten autenticarse
 *
 *  Resultado:
 *    - El token generado será usado en rutas protegidas
 *      mediante el middleware JWT (auth.middleware.ts)
 *
 * ------------------------------------------------------------
 *
 *  CONTEXTO ARQUITECTÓNICO
 *
 * Este archivo pertenece a la capa de:
 *
 *  Routing (definición de endpoints)
 *
 * Su única responsabilidad es enrutar solicitudes,
 * no contiene lógica de negocio.
 *
 * ------------------------------------------------------------
 *
 *  NOTAS IMPORTANTES
 *
 * - No valida lógica de negocio
 * - No genera el token directamente (delegado al controller)
 * - Solo define el flujo: Middleware → Controller
 *
 * ============================================================
 */

const router = Router();

router.post("/auth/token", basicAuthMiddleware, generateTokenHandler);

export default router;