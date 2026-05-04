import mongoose, { Schema, Document } from "mongoose";

/**
 * ============================================================
 *  ARCHIVO: profile.model.ts (profile-query-service)
 * ============================================================
 *
 *  PROPÓSITO
 * Este archivo define el modelo de datos "Profile" dentro del
 * microservicio "profile-query-service", utilizando Mongoose.
 *
 * Representa la estructura de los datos que serán consultados
 * por este servicio.
 *
 * ------------------------------------------------------------
 *
 *  ¿QUÉ HACE ESTE ARCHIVO?
 *
 * - Define el esquema de un perfil
 * - Establece tipos y validaciones básicas
 * - Permite consultar documentos almacenados en MongoDB
 *
 * ------------------------------------------------------------
 *
 *  ¿CÓMO FUNCIONA?
 *
 * 1. Se define un Schema de Mongoose con los campos:
 *
 *    - name        → Nombre del usuario
 *    - lastName    → Apellido
 *    - cellphone   → Teléfono
 *    - email       → Correo electrónico
 *    - address     → Dirección
 *
 * 2. Se aplican restricciones:
 *
 *    - required → campos obligatorios
 *    - type     → tipo de dato
 *
 * 3. Se habilitan timestamps:
 *
 *    → createdAt
 *    → updatedAt
 *
 * 4. Se exporta el modelo:
 *
 *    mongoose.model("Profile", schema)
 *
 * ------------------------------------------------------------
 *
 *  DIFERENCIA CON COMMAND SERVICE
 *
 * Aunque el esquema es similar al del Command Service:
 *
 *  En Query Service este modelo se utiliza exclusivamente
 *    para consultas (lectura de datos).
 *
 *  No se encarga de la creación o modificación directa
 *    de perfiles desde el cliente.
 *
 *  Los datos pueden ser sincronizados mediante eventos
 *    provenientes del Command Service.
 *
 * ------------------------------------------------------------
 *
 *  RELACIÓN CON OTROS COMPONENTES
 *
 *  Es utilizado por:
 *    - services/profile.service.ts
 *
 *  Es consumido por:
 *    - controllers/profile.controller.ts
 *
 *  Puede ser actualizado indirectamente por:
 *    - controllers/internal.controller.ts (eventos)
 *
 *  Persiste datos en:
 *    - MongoDB (colección "profiles")
 *
 * ------------------------------------------------------------
 *
 *  CONTEXTO ARQUITECTÓNICO
 *
 * Este archivo pertenece a la capa de:
 *
 *  Modelo / Persistencia (Data Layer)
 *
 * Forma parte del microservicio Query en una arquitectura CQRS.
 *
 * ------------------------------------------------------------
 *
 *  NOTAS IMPORTANTES
 *
 * - No contiene lógica de negocio
 * - No maneja requests HTTP
 * - Solo define la estructura de datos
 *
 * - En arquitecturas CQRS más avanzadas:
 *   - Este modelo podría diferir del modelo de Command
 *   - Podría optimizarse para consultas específicas
 *
 * ============================================================
 */


export interface IProfile extends Document {
  name: string;
  lastName: string;
  cellphone: string;
  email: string;
  address: string;
  isActive: boolean;
  createdAt: Date;
  updatedAt: Date;
}

const ProfileSchema: Schema = new Schema(
  {
    name: { type: String, required: true },
    lastName: { type: String, required: true },
    cellphone: { type: String, required: true },
    email: { type: String, required: true },
    address: { type: String, required: true },
    isActive: { type: Boolean, default: true }
  },
  {
    timestamps: true
  }
);

export default mongoose.model<IProfile>("Profile", ProfileSchema);