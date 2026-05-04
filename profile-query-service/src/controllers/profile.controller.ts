import { Request, Response } from "express";
import { getAllProfiles, getProfileById } from "../services/profile.service";
import mongoose from "mongoose";

/**
 * ============================================================
 *  ARCHIVO: profile.controller.ts (profile-query-service)
 * ============================================================
 *
 *  PROPÓSITO
 * Este controlador gestiona las operaciones de lectura (Query)
 * relacionadas con perfiles dentro del microservicio
 * "profile-query-service".
 *
 * Su responsabilidad es exponer endpoints que permiten consultar
 * datos sin modificar el estado del sistema.
 *
 * ------------------------------------------------------------
 *
 *  ¿QUÉ HACE ESTE CONTROLADOR?
 *
 * - Maneja solicitudes HTTP de consulta
 * - Recupera datos desde el service layer
 * - Retorna respuestas estructuradas al cliente
 *
 * Operaciones principales:
 *
 * - Obtener todos los perfiles
 * - Obtener un perfil por ID
 *
 * ------------------------------------------------------------
 *
 *  ¿CÓMO FUNCIONA?
 *
 * Flujo de ejecución:
 *
 * 1. El cliente realiza una solicitud HTTP (GET)
 *
 * 2. El middleware de autenticación (JWT) valida el acceso
 *
 * 3. El controlador:
 *    - Recibe parámetros (ej: id)
 *    - Valida formato (si aplica)
 *
 * 4. Llama al service layer:
 *
 *    profile.service.ts
 *
 * 5. El service:
 *    - Consulta MongoDB
 *    - Retorna los datos
 *
 * 6. El controlador:
 *    - Formatea la respuesta
 *    - Retorna status HTTP correspondiente
 *
 * ------------------------------------------------------------
 *
 *  DIFERENCIA CLAVE CON COMMAND SERVICE
 *
 * Este controlador:
 *
 *  NO crea perfiles
 *  NO actualiza perfiles
 *  NO elimina perfiles
 *
 * Solo realiza:
 *
 *  Lecturas (Query)
 *
 * Esto sigue el patrón CQRS:
 *
 * - Command → escritura
 * - Query   → lectura
 *
 * ------------------------------------------------------------
 *
 *  RELACIÓN CON OTROS COMPONENTES
 *
 *  Services:
 *    - profile.service.ts → lógica de consulta
 *
 *  Modelos:
 *    - profile.model.ts → estructura de datos
 *
 *  Middlewares:
 *    - auth.middleware.ts → validación JWT
 *
 *  Consumidores:
 *    - Cliente externo (Postman / Frontend)
 *
 * ------------------------------------------------------------
 *
 *  CONTEXTO ARQUITECTÓNICO
 *
 * Este archivo pertenece a la capa de:
 *
 *  Controller (gestión de requests HTTP)
 *
 * Forma parte del microservicio Query en una arquitectura CQRS.
 *
 * ------------------------------------------------------------
 *
 *  MANEJO DE ERRORES
 *
 * El controlador contempla:
 *
 * - Validación de ID inválido (400)
 * - Recurso no encontrado (404)
 * - Errores internos (500)
 *
 * ------------------------------------------------------------
 *
 *  NOTAS IMPORTANTES
 *
 * - No contiene lógica de negocio compleja
 * - No interactúa directamente con MongoDB
 * - Delega toda la lógica al service layer
 *
 * ============================================================
 */


// GET /profiles
export const getProfilesHandler = async (req: Request, res: Response) => {
  try {
    const page = parseInt(req.query.page as string) || 1;
    const limit = parseInt(req.query.limit as string) || 10;

    const { profiles, total } = await getAllProfiles(page, limit);

    res.status(200).json({
      message: "Profiles retrieved successfully",
      page,
      limit,
      total,
      data: profiles
    });

  } catch (error: any) {
    res.status(500).json({
      message: "Error retrieving profiles",
      error: error.message
    });
  }
};

// GET /profiles/:id
export const getProfileByIdHandler = async (
    req: Request<{ id: string }>,
    res: Response
) => {
  try {
    const { id } = req.params;

    // Validación de ObjectId
    if (!mongoose.Types.ObjectId.isValid(id)) {
      return res.status(400).json({
        message: "Invalid profile ID format"
      });
    }

    const profile = await getProfileById(id);

    if (!profile) {
      return res.status(404).json({
        message: "Profile not found"
      });
    }

    res.status(200).json({
      message: "Profile retrieved successfully",
      data: profile
    });

  } catch (error: any) {
    res.status(500).json({
      message: "Error retrieving profile",
      error: error.message
    });
  }
};