import axios from "axios";
import jwt from "jsonwebtoken";


/**
 * ============================================================
 *  ARCHIVO: queryServiceClient.ts (profile-command-service)
 * ============================================================
 *
 *  PROPÓSITO
 * Este archivo implementa la comunicación entre microservicios,
 * específicamente desde el "profile-command-service" hacia
 * el "profile-query-service".
 *
 * Su responsabilidad es notificar eventos que ocurren en el
 * sistema cuando se modifican perfiles.
 *
 * ------------------------------------------------------------
 *
 *  ¿QUÉ HACE ESTE ARCHIVO?
 *
 * Define una función que:
 *
 * - Construye una solicitud HTTP
 * - Envía eventos al microservicio Query
 * - Maneja errores sin afectar la operación principal
 *
 * ------------------------------------------------------------
 *
 *  ¿CÓMO FUNCIONA?
 *
 * Flujo de ejecución:
 *
 * 1. El controller (profile.controller.ts) invoca:
 *
 *    notifyQueryService(eventType, profileId)
 *
 * 2. Se obtiene la URL del Query Service desde variables
 *    de entorno:
 *
 *    QUERY_SERVICE_URL
 *
 * 3. Se construye una solicitud HTTP POST hacia:
 *
 *    /internal/profile-events
 *
 * 4. Se envía un payload con:
 *
 *    {
 *      eventType,
 *      profileId,
 *      sourceService
 *    }
 *
 * 5. Se incluyen headers de seguridad:
 *
 *    - JWT (Authorization Bearer)
 *    - API Key
 *    - API Secret
 *
 * 6. El Query Service recibe el evento y lo procesa
 *
 * ------------------------------------------------------------
 *
 *  MODELO DE COMUNICACIÓN
 *
 * Este archivo implementa un modelo:
 *
 *  Event-driven (basado en eventos)
 *
 * Donde:
 *
 * - Command Service → emite eventos
 * - Query Service   → consume eventos
 *
 * Esto permite:
 *
 * - Desacoplar servicios
 * - Escalar independientemente
 * - Mantener consistencia eventual
 *
 * ------------------------------------------------------------
 *
 *  MANEJO DE ERRORES
 *
 * Este cliente:
 *
 * - Atrapa errores de la comunicación HTTP
 * - Loggea el error en consola
 * - NO interrumpe la operación principal
 *
 * Esto es importante porque:
 *
 *  La operación principal (ej: crear perfil)
 *    no debe fallar si el evento no se entrega
 *
 * ------------------------------------------------------------
 *
 *  RELACIÓN CON OTROS COMPONENTES
 *
 *  Invocado por:
 *    - profile.controller.ts
 *
 *  Se comunica con:
 *    - profile-query-service (endpoint interno)
 *
 *  Depende de:
 *    - Variables de entorno (URL y credenciales)
 *
 * ------------------------------------------------------------
 *
 *  CONTEXTO ARQUITECTÓNICO
 *
 * Este archivo pertenece a la capa de:
 *
 *  Integración / Comunicación entre servicios
 *
 * Actúa como cliente HTTP interno del sistema.
 *
 * ------------------------------------------------------------
 *
 *  NOTAS IMPORTANTES
 *
 * - No contiene lógica de negocio
 * - No valida datos
 * - Solo envía eventos
 *
 * - En sistemas más avanzados podría ser reemplazado por:
 *   - Kafka
 *   - RabbitMQ
 *   - Azure Service Bus
 *
 * ============================================================
 */

export const notifyQueryService = async (
  eventType: string,
  profileId: string
) => {
  try {
    const queryServiceUrl = process.env.QUERY_SERVICE_URL;

    if (!queryServiceUrl) {
      console.warn("QUERY_SERVICE_URL is not configured");
      return;
    }

    const internalToken = jwt.sign(
      {
        source: "profile-command-service",
        purpose: "internal-profile-event"
      },
      process.env.JWT_SECRET as string,
      { expiresIn: "5m" }
    );

    await axios.post(
      `${queryServiceUrl}/internal/profile-events`,
      {
        eventType,
        profileId,
        sourceService: "profile-command-service"
      },
      {
        headers: {
          Authorization: `Bearer ${internalToken}`,
          "x-api-key": process.env.API_KEY,
          "x-api-secret": process.env.API_SECRET
        }
      }
    );
  } catch (error: any) {
    if (error.response) {
      console.error("Error notifying profile-query-service:", {
        status: error.response.status,
        data: error.response.data
      });
    } else {
      console.error("Error notifying profile-query-service:", error.message);
    }
  }
};