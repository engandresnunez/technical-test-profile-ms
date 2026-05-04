import { Request, Response, NextFunction } from "express";
import jwt from "jsonwebtoken";

/**
 * ============================================================
 *  ARCHIVO: auth.middleware.ts (profile-query-service)
 * ============================================================
 *
 *  PROPÓSITO
 * Este middleware se encarga de validar tokens JWT en las
 * rutas protegidas del microservicio "profile-query-service".
 *
 * Garantiza que solo clientes autenticados puedan acceder a
 * endpoints de consulta y endpoints internos de eventos.
 *
 * ------------------------------------------------------------
 *
 *  ¿QUÉ ES JWT?
 *
 * JSON Web Token (JWT) es un estándar que permite transmitir
 * información segura entre cliente y servidor mediante un token
 * firmado digitalmente.
 *
 * Se envía en el header:
 *
 *    Authorization: Bearer <token>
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
 *
 * 2. Verifica formato:
 *
 *    Debe ser:
 *    Authorization: Bearer <token>
 *
 *    → Si es inválido:
 *       - Responde 401 Unauthorized
 *
 * 3. Extrae el token
 *
 * 4. Verifica el token usando:
 *
 *    jwt.verify(token, JWT_SECRET)
 *
 * 5. Si el token es inválido o expirado:
 *    - Responde 401 Unauthorized
 *
 * 6. Si el token es válido:
 *    - Permite continuar la ejecución (next())
 *
 * ------------------------------------------------------------
 *
 *  SEGURIDAD EN QUERY SERVICE
 *
 * Este middleware protege:
 *
 *  Endpoints de consulta:
 *    - GET /api/profiles
 *    - GET /api/profiles/:id
 *
 *  Endpoints internos:
 *    - POST /api/internal/profile-events
 *
 * Esto garantiza que:
 *
 * - Solo clientes autenticados consulten datos
 * - Solo el Command Service pueda enviar eventos
 *
 * ------------------------------------------------------------
 *
 *  RELACIÓN CON OTROS COMPONENTES
 *
 *  Es utilizado por:
 *    - routes/profile.routes.ts
 *    - routes/internal.routes.ts
 *
 *  Trabaja junto a:
 *    - auth.controller.ts (en command-service)
 *
 *  Permite acceso a:
 *    - controllers/profile.controller.ts
 *    - controllers/internal.controller.ts
 *
 * ------------------------------------------------------------
 *
 *  CONTEXTO ARQUITECTÓNICO
 *
 * Este archivo pertenece a la capa de:
 *
 *  Middleware de seguridad (autenticación)
 *
 * Actúa como filtro previo a la ejecución de controladores.
 *
 * ------------------------------------------------------------
 *
 *  NOTAS IMPORTANTES
 *
 * - No genera tokens, solo los valida
 * - No contiene lógica de negocio
 * - Aplica seguridad de forma transversal
 *
 * - En sistemas más avanzados se podría extender con:
 *   - Roles (RBAC)
 *   - Scopes
 *   - OAuth2 / OpenID Connect
 *
 * ============================================================
 */


export const authMiddleware = (
  req: Request,
  res: Response,
  next: NextFunction
) => {
  const authHeader = req.headers.authorization;
  const apiKey = req.headers["x-api-key"];
  const apiSecret = req.headers["x-api-secret"];

  if (!authHeader || !authHeader.startsWith("Bearer ")) {
    return res.status(401).json({
      message: "Missing or invalid authorization header"
    });
  }

  if (
    apiKey !== process.env.API_KEY ||
    apiSecret !== process.env.API_SECRET
  ) {
    return res.status(401).json({
      message: "Invalid API key or secret"
    });
  }

  const token = authHeader.split(" ")[1];

  try {
    jwt.verify(token, process.env.JWT_SECRET as string);
    next();
  } catch {
    return res.status(401).json({
      message: "Invalid or expired token"
    });
  }
};