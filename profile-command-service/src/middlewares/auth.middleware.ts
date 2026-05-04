import { Request, Response, NextFunction } from "express";
import jwt from "jsonwebtoken";

/**
 * ============================================================
 *  ARCHIVO: auth.middleware.ts (profile-command-service)
 * ============================================================
 *
 *  PROPÓSITO
 * Este middleware se encarga de validar tokens JWT en rutas
 * protegidas del sistema, asegurando que solo usuarios
 * autenticados puedan acceder a operaciones sensibles.
 *
 * ------------------------------------------------------------
 *
 *  ¿QUÉ ES JWT?
 *
 * JSON Web Token (JWT) es un estándar para transmitir
 * información segura entre cliente y servidor.
 *
 * Se envía en el header HTTP:
 *
 *    Authorization: Bearer <token>
 *
 * El token contiene información firmada digitalmente que
 * el servidor puede verificar sin consultar base de datos.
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
 *       - Mensaje: "Missing Authorization header"
 *
 * 2. Verifica formato del header:
 *
 *    Debe ser:
 *    Authorization: Bearer <token>
 *
 *    → Si el formato es inválido:
 *       - Responde 401 Unauthorized
 *
 * 3. Extrae el token
 *
 * 4. Verifica el token usando JWT_SECRET:
 *
 *    jwt.verify(token, JWT_SECRET)
 *
 * 5. Si el token es inválido o expirado:
 *    - Responde 401 Unauthorized
 *    - Mensaje: "Invalid or expired token"
 *
 * 6. Si el token es válido:
 *    - Se adjunta la información decodificada al request
 *      (ej: req.user)
 *    - Se ejecuta next() y continúa el flujo
 *
 * ------------------------------------------------------------
 *
 *  ¿POR QUÉ ES IMPORTANTE?
 *
 * Este middleware protege endpoints críticos como:
 *
 * - Crear perfil
 * - Actualizar perfil
 * - Eliminar perfil
 *
 * Evita accesos no autorizados al sistema.
 *
 * ------------------------------------------------------------
 *
 *  RELACIÓN CON OTROS COMPONENTES
 *
 * ➤ Es utilizado en:
 *    - routes/profile.routes.ts
 *
 * ➤ Trabaja junto a:
 *    - auth.controller.ts → genera el token
 *    - basicAuth.middleware.ts → protege la generación del token
 *
 * ➤ Permite:
 *    - Acceso seguro a profile.controller.ts
 *
 * ------------------------------------------------------------
 *
 *  CONTEXTO ARQUITECTÓNICO
 *
 * Este archivo pertenece a la capa de:
 *
 *  Middleware de seguridad (autenticación)
 *
 * Actúa como filtro antes de ejecutar lógica de negocio.
 *
 * ------------------------------------------------------------
 *
 *  NOTAS IMPORTANTES
 *
 * - No genera tokens, solo los valida
 * - No consulta base de datos (stateless auth)
 * - Mejora el rendimiento al evitar lookups constantes
 * - En sistemas más avanzados puede combinarse con:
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