import { Request, Response, NextFunction } from "express";

/**
 * ============================================================
 *  ARCHIVO: basicAuth.middleware.ts (profile-command-service)
 * ============================================================
 *
 *  PROPÓSITO
 * Este middleware implementa autenticación basada en Basic Auth
 * para proteger endpoints sensibles, específicamente el endpoint
 * de generación de tokens JWT.
 *
 * ------------------------------------------------------------
 *
 *  ¿QUÉ ES BASIC AUTH?
 *
 * Basic Authentication es un mecanismo de autenticación HTTP
 * donde el cliente envía credenciales en el header:
 *
 *    Authorization: Basic base64(username:password)
 *
 * Estas credenciales son codificadas en Base64 y deben ser
 * decodificadas por el servidor para validarlas.
 *
 * ------------------------------------------------------------
 *
 *  ¿CÓMO FUNCIONA ESTE MIDDLEWARE?
 *
 * Flujo de ejecución:
 *
 * 1. Verifica si existe el header "Authorization"
 *
 *    → Si no existe:
 *       - Responde 401 Unauthorized
 *       - Mensaje: "Missing or invalid Basic Authorization header"
 *
 * 2. Extrae el contenido del header:
 *
 *    Authorization: Basic <encoded>
 *
 * 3. Decodifica el valor Base64:
 *
 *    base64(username:password) → username:password
 *
 * 4. Separa usuario y contraseña
 *
 * 5. Compara contra variables de entorno:
 *
 *    BASIC_AUTH_USER
 *    BASIC_AUTH_PASSWORD
 *
 * 6. Si no coinciden:
 *    - Responde 401 Unauthorized
 *    - Mensaje: "Invalid Basic Auth credentials"
 *
 * 7. Si son válidas:
 *    → Ejecuta next() y permite continuar la petición
 *
 * ------------------------------------------------------------
 *
 *  ¿POR QUÉ USAR BASIC AUTH AQUÍ?
 *
 * Este middleware protege el endpoint:
 *
 *    POST /api/auth/token
 *
 * Razones:
 *
 * - Evitar generación de tokens por usuarios no autorizados
 * - Agregar una capa inicial de seguridad antes del JWT
 * - Simular autenticación cliente-servidor (machine-to-machine)
 *
 * ------------------------------------------------------------
 *
 *  RELACIÓN CON OTROS COMPONENTES
 *
 *  Es utilizado en:
 *    - routes/auth.routes.ts
 *
 *  Permite acceso a:
 *    - auth.controller.ts (generación de token)
 *
 *  Complementa:
 *    - auth.middleware.ts (validación JWT en rutas protegidas)
 *
 * ------------------------------------------------------------
 *
 *  CONTEXTO ARQUITECTÓNICO
 *
 * Este archivo pertenece a la capa de:
 *
 *  Middleware (seguridad transversal)
 *
 * Su responsabilidad es interceptar solicitudes HTTP antes
 * de llegar al controlador.
 *
 * ------------------------------------------------------------
 *
 *  NOTAS IMPORTANTES
 *
 * - No genera tokens, solo valida credenciales
 * - No contiene lógica de negocio
 * - Es reutilizable para otros endpoints si se requiere
 * - En producción, este mecanismo puede ser reemplazado
 *   por OAuth, API Gateway o Identity Providers
 *
 * ============================================================
 */

export const basicAuthMiddleware = (
  req: Request,
  res: Response,
  next: NextFunction
) => {
  const authHeader = req.headers.authorization;

  if (!authHeader || !authHeader.startsWith("Basic ")) {
    return res.status(401).json({
      message: "Missing or invalid Basic Authorization header"
    });
  }

  const base64Credentials = authHeader.split(" ")[1];
  const credentials = Buffer.from(base64Credentials, "base64").toString("utf-8");

  const [username, password] = credentials.split(":");

  if (
    username !== process.env.BASIC_AUTH_USERNAME ||
    password !== process.env.BASIC_AUTH_PASSWORD
  ) {
    return res.status(401).json({
      message: "Invalid Basic Auth credentials"
    });
  }

  next();
};