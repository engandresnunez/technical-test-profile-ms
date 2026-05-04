import mongoose, { Schema, Document } from "mongoose";

/**
 * ============================================================
 *  ARCHIVO: profileEvent.model.ts (profile-query-service)
 * ============================================================
 *
 *  PROPÓSITO
 * Este archivo define el modelo "ProfileEvent", utilizado para
 * registrar eventos relacionados con perfiles dentro del
 * microservicio "profile-query-service".
 *
 * Permite llevar un historial de cambios ocurridos en el sistema.
 *
 * ------------------------------------------------------------
 *
 *  ¿QUÉ HACE ESTE ARCHIVO?
 *
 * - Define la estructura de eventos de perfil
 * - Permite almacenar información sobre operaciones realizadas
 * - Facilita auditoría y trazabilidad del sistema
 *
 * ------------------------------------------------------------
 *
 *  ¿CÓMO FUNCIONA?
 *
 * Cada documento representa un evento generado por el
 * profile-command-service, por ejemplo:
 *
 *    - PROFILE_CREATED
 *    - PROFILE_UPDATED
 *    - PROFILE_DELETED
 *
 * Estructura típica:
 *
 *    {
 *      eventType,
 *      profileId,
 *      sourceService,
 *      timestamp
 *    }
 *
 * 1. El Command Service envía un evento
 * 2. El Query Service lo recibe
 * 3. Se registra en esta colección
 *
 * ------------------------------------------------------------
 *
 *  ROL EN LA ARQUITECTURA
 *
 * Este modelo forma parte del flujo event-driven:
 *
 * - Command Service → emite eventos
 * - Query Service   → los consume y registra
 *
 * Permite:
 *
 * - Auditoría de operaciones
 * - Debugging del sistema
 * - Análisis de comportamiento
 *
 * ------------------------------------------------------------
 *
 *  RELACIÓN CON OTROS COMPONENTES
 *
 *  Es utilizado por:
 *    - controllers/internal.controller.ts
 *
 *  Registra eventos enviados desde:
 *    - profile-command-service
 *
 *  Complementa:
 *    - models/profile.model.ts
 *
 * ------------------------------------------------------------
 *
 *  CONTEXTO ARQUITECTÓNICO
 *
 * Este archivo pertenece a la capa de:
 *
 *  Modelo / Persistencia (Data Layer)
 *
 * Específicamente enfocado en eventos del sistema.
 *
 * ------------------------------------------------------------
 *
 *  NOTAS IMPORTANTES
 *
 * - No contiene lógica de negocio
 * - No interactúa con el cliente directamente
 * - Solo registra eventos internos
 *
 * - En sistemas más avanzados:
 *   - Esto podría reemplazarse por un event store
 *   - O integrarse con herramientas de observabilidad
 *
 * ============================================================
 */

export interface IProfileEvent extends Document {
  eventType: string;
  profileId: string;
  sourceService: string;
  receivedAt: Date;
}

const ProfileEventSchema: Schema = new Schema(
  {
    eventType: { type: String, required: true },
    profileId: { type: String, required: true },
    sourceService: { type: String, required: true },
    receivedAt: { type: Date, default: Date.now }
  },
  {
    timestamps: true
  }
);

export default mongoose.model<IProfileEvent>("ProfileEvent", ProfileEventSchema);