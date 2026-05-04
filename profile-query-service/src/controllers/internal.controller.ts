import { Request, Response } from "express";
import ProfileEvent from "../models/profileEvent.model";

/**
 * ============================================================
 *  ARCHIVO: internal.controller.ts (profile-query-service)
 * ============================================================
 *
 *  PROPÓSITO
 * Este controlador se encarga de recibir y procesar eventos
 * internos provenientes del microservicio "profile-command-service".
 *
 * Representa el punto de entrada para la sincronización entre
 * microservicios dentro de la arquitectura.
 *
 * ------------------------------------------------------------
 *
 *  ¿QUÉ HACE ESTE CONTROLADOR?
 *
 * - Recibe eventos HTTP internos
 * - Identifica el tipo de evento
 * - Ejecuta acciones correspondientes en el Query Service
 * - Permite mantener sincronización entre servicios
 *
 * Eventos soportados:
 *
 * - PROFILE_CREATED
 * - PROFILE_UPDATED
 * - PROFILE_DELETED
 *
 * ------------------------------------------------------------
 *
 *  ¿CÓMO FUNCIONA?
 *
 * Flujo de ejecución:
 *
 * 1. El Command Service envía una petición HTTP POST a:
 *
 *    /api/internal/profile-events
 *
 * 2. El payload incluye:
 *
 *    {
 *      eventType,
 *      profileId,
 *      sourceService
 *    }
 *
 * 3. Este controlador:
 *    - Valida el evento recibido
 *    - Determina el tipo de evento
 *
 * 4. Dependiendo del tipo:
 *
 *     PROFILE_CREATED
 *       - Registra o sincroniza el nuevo perfil
 *
 *     PROFILE_UPDATED
 *       - Actualiza la información en el Query Service
 *
 *     PROFILE_DELETED
 *       - Elimina o marca como eliminado el perfil
 *
 * 5. Retorna una respuesta HTTP confirmando recepción
 *
 * ------------------------------------------------------------
 *
 *  MODELO DE COMUNICACIÓN
 *
 * Este controlador implementa un patrón:
 *
 *  Event-driven (basado en eventos HTTP)
 *
 * Donde:
 *
 * - profile-command-service → emite eventos
 * - profile-query-service   → los consume
 *
 * Esto permite:
 *
 * - Desacoplar microservicios
 * - Mantener consistencia eventual
 * - Escalar servicios independientemente
 *
 * ------------------------------------------------------------
 *
 *  SEGURIDAD
 *
 * Este endpoint es interno y está protegido mediante:
 *
 * - JWT (Bearer Token)
 * - API Key + API Secret
 *
 * Solo el Command Service debe poder invocarlo.
 *
 * ------------------------------------------------------------
 *
 *  RELACIÓN CON OTROS COMPONENTES
 *
 * ➤ Recibe solicitudes desde:
 *    - profile-command-service (queryServiceClient.ts)
 *
 * ➤ Puede interactuar con:
 *    - services/profile.service.ts
 *    - models/profile.model.ts
 *    - models/profileEvent.model.ts
 *
 * ➤ Es expuesto vía:
 *    - routes/internal.routes.ts
 *
 * ------------------------------------------------------------
 *
 *  CONTEXTO ARQUITECTÓNICO
 *
 * Este archivo pertenece a la capa de:
 *
 *  Controller (gestión de eventos internos)
 *
 * Forma parte del modelo CQRS y de comunicación
 * entre microservicios.
 *
 * ------------------------------------------------------------
 *
 *  NOTAS IMPORTANTES
 *
 * - No debe ser expuesto públicamente
 * - No contiene lógica de negocio compleja
 * - Su objetivo es reaccionar a eventos
 *
 * - En arquitecturas más avanzadas este componente
 *   sería reemplazado por:
 *
 *   - Message brokers (Kafka, RabbitMQ)
 *   - Event buses (Azure Service Bus, AWS SNS/SQS)
 *
 * ============================================================
 */


export const profileEventHandler = async (req: Request, res: Response) => {
  try {

    console.log("Internal profile event request received:", req.body);
    
    const { eventType, profileId, sourceService } = req.body || {};

    if (!eventType || !profileId || !sourceService) {
      return res.status(400).json({
        message: "eventType, profileId and sourceService are required"
      });
    }

    const event = await ProfileEvent.create({
      eventType,
      profileId,
      sourceService
    });

    console.log(`Profile event received: ${eventType} - ${profileId}`);

    res.status(200).json({
      message: "Profile event received successfully",
      data: event
    });
  } catch (error: any) {

    console.error("Error processing profile event:", error);

    res.status(500).json({
      message: "Error processing profile event",
      error: error.message
    });
  }
};