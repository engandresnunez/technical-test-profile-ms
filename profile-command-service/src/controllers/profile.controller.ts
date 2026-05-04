import { Request, Response } from "express";
import { isValidObjectId } from "../utils/validators";
import {
  createProfile,
  getProfiles,
  getProfileById,
  updateProfileById,
  deleteProfileById
} from "../services/profile.service";
import { notifyQueryService } from "../utils/queryServiceClient";


/**
 * ============================================================
 *  ARCHIVO: profile.controller.ts (profile-command-service)
 * ============================================================
 *
 *  PROPÓSITO
 * Este controlador gestiona todas las operaciones relacionadas
 * con perfiles dentro del microservicio Command.
 *
 * Su responsabilidad es:
 *
 * - Recibir solicitudes HTTP del cliente
 * - Validar datos de entrada
 * - Delegar la lógica al service layer
 * - Retornar respuestas HTTP
 * - Notificar eventos al microservicio Query
 *
 * ------------------------------------------------------------
 *
 *  ¿QUÉ HACE ESTE CONTROLADOR?
 *
 * Implementa operaciones de escritura (Command):
 *
 * - Crear perfil
 * - Actualizar perfil
 * - Eliminar perfil
 *
 * Estas operaciones modifican el estado del sistema.
 *
 * Además, después de cada operación exitosa:
 *
 *  Notifica al microservicio "profile-query-service"
 *    mediante una llamada HTTP interna
 *
 * ------------------------------------------------------------
 *
 *  ¿CÓMO FUNCIONA?
 *
 * Flujo general:
 *
 * 1. Recibe request HTTP desde cliente (Postman / Frontend)
 *
 * 2. Valida datos de entrada (campos obligatorios)
 *
 * 3. Llama al service layer:
 *
 *    profile.service.ts
 *
 * 4. El service:
 *    - Interactúa con MongoDB
 *    - Ejecuta lógica de negocio
 *
 * 5. Si la operación es exitosa:
 *
 *     Se ejecuta notifyQueryService()
 *
 *    Tipos de eventos:
 *
 *    - PROFILE_CREATED
 *    - PROFILE_UPDATED
 *    - PROFILE_DELETED
 *
 * 6. Se retorna respuesta HTTP al cliente
 *
 * ------------------------------------------------------------
 *
 *  COMUNICACIÓN ENTRE MICROSERVICIOS
 *
 * Este controlador implementa un patrón tipo:
 *
 *  Event-driven (simulado vía HTTP)
 *
 * Donde:
 *
 * profile-command-service → emite eventos
 * profile-query-service   → consume eventos
 *
 * Esto permite:
 *
 * - Desacoplar lectura y escritura
 * - Mantener sincronización entre servicios
 * - Escalar cada microservicio de forma independiente
 *
 * ------------------------------------------------------------
 *
 *  RELACIÓN CON OTROS COMPONENTES
 *
 *  Services:
 *    - profile.service.ts → lógica de negocio
 *
 *  Utilidades:
 *    - queryServiceClient.ts → comunicación entre MS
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
 * Forma parte del patrón CQRS:
 *
 * - Command Service → escritura
 * - Query Service   → lectura
 *
 * ------------------------------------------------------------
 *
 *  MANEJO DE ERRORES
 *
 * El controlador contempla:
 *
 * - Validación de campos requeridos (400)
 * - Recursos no encontrados (404)
 * - Errores internos (500)
 *
 * Esto asegura respuestas claras y consistentes.
 *
 * ------------------------------------------------------------
 *
 *  NOTAS IMPORTANTES
 *
 * - No contiene lógica compleja (delegada al service)
 * - No accede directamente a la base de datos
 * - Actúa como capa de orquestación
 *
 * ============================================================
 */


export const createProfileHandler = async (req: Request, res: Response) => {
  try {
    const { name, lastName, cellphone, email, address } = req.body;

    //  Validación básica
    if (!name || !lastName || !cellphone || !email || !address) {
      return res.status(400).json({
        message: "All fields are required"
      });
    }

    const profile = await createProfile(req.body);
    
   // Notificación a Query
    await notifyQueryService("PROFILE_CREATED", profile.id);

    res.status(201).json({
      message: "Profile created successfully",
      data: profile
    });
  } catch (error: any) {
    //  Manejo de error de duplicado
    if (error.code === 11000) {
      return res.status(400).json({
        message: "Email already exists"
      });
    }

    res.status(500).json({
      message: "Error creating profile",
      error: error.message
    });
  }
};

export const getProfilesHandler = async (req: Request, res: Response) => {
  try {
    const profiles = await getProfiles();

    res.status(200).json({
      message: "Profiles retrieved successfully",
      total: profiles.length,
      data: profiles
    });
  } catch (error: any) {
    res.status(500).json({
      message: "Error retrieving profiles",
      error: error.message
    });
  }
};

export const getProfileByIdHandler = async (
  req: Request<{ id: string }>,
  res: Response
) => {
  try {
    const { id } = req.params;

    if (!isValidObjectId(id)) {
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

export const updateProfileByIdHandler = async (
  req: Request<{ id: string }>,
  res: Response
) => {
  try {
    const { id } = req.params;

    if (!isValidObjectId(id)) {
      return res.status(400).json({
        message: "Invalid profile ID format"
      });
    }

    const profile = await updateProfileById(id, req.body);

    if (!profile) {
      return res.status(404).json({
        message: "Profile not found"
      });
    }

    // Notificación a Query
    await notifyQueryService("PROFILE_UPDATED", profile.id);

    res.status(200).json({
      message: "Profile updated successfully",
      data: profile
    });
  } catch (error: any) {
    if (error.code === 11000) {
      return res.status(400).json({
        message: "Email already exists"
      });
    }

    res.status(500).json({
      message: "Error updating profile",
      error: error.message
    });
  }
};

export const deleteProfileByIdHandler = async (
  req: Request<{ id: string }>,
  res: Response
) => {
  try {
    const { id } = req.params;

    if (!isValidObjectId(id)) {
      return res.status(400).json({
        message: "Invalid profile ID format"
      });
    }

    const profile = await deleteProfileById(id);

    if (!profile) {
      return res.status(404).json({
        message: "Profile not found"
      });
    }

    // Notificación a Query
    await notifyQueryService("PROFILE_DELETED", profile.id);

    res.status(200).json({
      message: "Profile deleted successfully"
    });
  } catch (error: any) {
    res.status(500).json({
      message: "Error deleting profile",
      error: error.message
    });
  }
};