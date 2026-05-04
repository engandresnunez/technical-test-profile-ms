import { Request, Response } from "express";
import jwt from "jsonwebtoken";

/**
 * ============================================================
 *  ARCHIVO: auth.controller.ts (profile-command-service)
 * ============================================================
 *
 *  PROPÓSITO
 * Este controlador se encarga de gestionar la generación de
 * tokens JWT (JSON Web Tokens) para clientes autenticados.
 *
 * Representa el punto donde se emiten credenciales que permitirán
 * acceder a los endpoints protegidos del sistema.
 *
 * ------------------------------------------------------------
 *
 *  ¿QUÉ HACE ESTE CONTROLADOR?
 *
 * - Recibe una solicitud de generación de token
 * - Valida credenciales adicionales (API Key y API Secret)
 * - Genera un JWT firmado con información del cliente
 * - Retorna el token al consumidor
 *
 * ------------------------------------------------------------
 *
 *  ¿CÓMO FUNCIONA?
 *
 * Flujo de ejecución:
 *
 * 1. El cliente realiza una petición:
 *
 *    POST /api/auth/token
 *
 * 2. El endpoint ya viene protegido por Basic Auth
 *    (validado en basicAuth.middleware.ts)
 *
 * 3. Este controlador recibe el body:
 *
 *    {
 *      apiKey,
 *      apiSecret
 *    }
 *
 * 4. Se validan contra variables de entorno:
 *
 *    API_KEY
 *    API_SECRET
 *
 *    → Si no coinciden:
 *       - Responde 401 Unauthorized
 *
 * 5. Si son válidas:
 *
 *    → Se genera un JWT usando:
 *
 *       jwt.sign(payload, JWT_SECRET, opciones)
 *
 * 6. El token incluye información como:
 *
 *    - Identificador del cliente
 *    - Timestamp de emisión
 *
 * 7. Se retorna el token al cliente
 *
 * ------------------------------------------------------------
 *
 *  MODELO DE SEGURIDAD IMPLEMENTADO
 *
 * Este sistema usa un esquema de autenticación en dos capas:
 *
 * 1. Basic Auth:
 *    - Protege la generación del token
 *
 * 2. API Key + Secret:
 *    - Valida cliente autorizado
 *
 * 3. JWT:
 *    - Permite autenticación stateless en futuras requests
 *
 * ------------------------------------------------------------
 *
 *  RELACIÓN CON OTROS COMPONENTES
 *
 *  Es invocado desde:
 *    - routes/auth.routes.ts
 *
 *  Depende de:
 *    - basicAuth.middleware.ts (protección previa)
 *
 *  Provee token para:
 *    - auth.middleware.ts (validación en rutas protegidas)
 *
 *  Es consumido por:
 *    - Postman / cliente externo
 *
 * ------------------------------------------------------------
 *
 *  CONTEXTO ARQUITECTÓNICO
 *
 * Este archivo pertenece a la capa de:
 *
 *  Controller (gestión de requests HTTP)
 *
 * Maneja la entrada/salida, pero no lógica compleja.
 *
 * ------------------------------------------------------------
 *
 *  NOTAS IMPORTANTES
 *
 * - No maneja lógica de negocio
 * - No consulta base de datos
 * - Emite tokens stateless (no persistidos)
 *
 * - En producción se podría extender con:
 *   - Expiración configurable
 *   - Refresh tokens
 *   - Revocación de tokens
 *
 * ============================================================
 */

export const generateTokenHandler = (req: Request, res: Response) => {
  try {
    const { apiKey, apiSecret } = req.body;

    // Validar credenciales
    if (
      apiKey !== process.env.API_KEY ||
      apiSecret !== process.env.API_SECRET
    ) {
      return res.status(401).json({
        message: "Invalid credentials"
      });
    }

    // Crear payload
    const payload = {
      service: "profile-command-service"
    };

    // Generar token
    const token = jwt.sign(payload, process.env.JWT_SECRET as string, {
      expiresIn: "1h"
    });

    res.status(200).json({
      message: "Token generated successfully",
      token
    });

  } catch (error: any) {
    res.status(500).json({
      message: "Error generating token",
      error: error.message
    });
  }
};