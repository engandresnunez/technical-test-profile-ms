import mongoose, { Schema, Document } from "mongoose";

/**
 * ============================================================
 *  ARCHIVO: profile.model.ts (profile-command-service)
 * ============================================================
 *
 *  PROPÓSITO
 * Este archivo define el modelo de datos "Profile" utilizando
 * Mongoose, estableciendo la estructura, tipos y restricciones
 * de los documentos almacenados en MongoDB.
 *
 * ------------------------------------------------------------
 *
 *  ¿QUÉ HACE ESTE ARCHIVO?
 *
 * - Define el esquema de un perfil
 * - Establece validaciones a nivel de base de datos
 * - Crea el modelo que será utilizado para operaciones CRUD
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
 *    - email       → Correo electrónico (único)
 *    - address     → Dirección
 *
 * 2. Se aplican restricciones:
 *
 *    - required → campos obligatorios
 *    - unique   → email no duplicado
 *    - type     → validación de tipo de dato
 *
 * 3. Se habilita timestamps:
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
 *  RELACIÓN CON OTROS COMPONENTES
 *
 *  Es utilizado por:
 *    - services/profile.service.ts
 *
 *  Es alimentado desde:
 *    - controllers/profile.controller.ts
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
 * Representa la estructura de los datos en la base de datos.
 *
 * ------------------------------------------------------------
 *
 *  NOTAS IMPORTANTES
 *
 * - No contiene lógica de negocio
 * - Solo define estructura y restricciones
 * - Validaciones adicionales deben manejarse en controller/service
 *
 * - El campo "email" es único → evita duplicados
 *
 * - En producción se podrían agregar:
 *   - Índices compuestos
 *   - Validaciones más estrictas
 *   - Soft delete (campo isActive)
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
    email: { type: String, required: true, unique: true },
    address: { type: String, required: true },
    isActive: { type: Boolean, default: true }
  },
  {
    timestamps: true
  }
);

export default mongoose.model<IProfile>("Profile", ProfileSchema);