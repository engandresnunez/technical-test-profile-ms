import Profile, { IProfile } from "../models/profile.model";

/**
 * ============================================================
 *  ARCHIVO: profile.service.ts (profile-command-service)
 * ============================================================
 *
 *  PROPÓSITO
 * Este archivo contiene la lógica de negocio relacionada con
 * la gestión de perfiles dentro del microservicio Command.
 *
 * Actúa como intermediario entre el controlador (HTTP layer)
 * y el modelo de datos (Mongoose).
 *
 * ------------------------------------------------------------
 *
 *  ¿QUÉ HACE ESTE ARCHIVO?
 *
 * - Ejecuta operaciones CRUD sobre perfiles
 * - Interactúa directamente con el modelo de MongoDB
 * - Encapsula la lógica de acceso a datos
 *
 * ------------------------------------------------------------
 *
 *  ¿CÓMO FUNCIONA?
 *
 * Este service expone funciones que son utilizadas por el
 * controlador:
 *
 * - createProfile(data)
 *   → Crea un nuevo perfil en la base de datos
 *
 * - getProfiles()
 *   → Obtiene todos los perfiles
 *
 * - getProfileById(id)
 *   → Obtiene un perfil por su ID
 *
 * - updateProfileById(id, data)
 *   → Actualiza un perfil existente
 *
 * - deleteProfileById(id)
 *   → Elimina un perfil (o realiza soft delete si aplica)
 *
 * Flujo típico:
 *
 * Controller → Service → Model → MongoDB
 *
 * ------------------------------------------------------------
 *
 *  RELACIÓN CON OTROS COMPONENTES
 *
 *  Es invocado por:
 *    - controllers/profile.controller.ts
 *
 *  Depende de:
 *    - models/profile.model.ts
 *
 *  Impacta:
 *    - Base de datos MongoDB
 *
 *  Desencadena:
 *    - Eventos hacia Query Service (desde el controller)
 *
 * ------------------------------------------------------------
 *
 *  CONTEXTO ARQUITECTÓNICO
 *
 * Este archivo pertenece a la capa de:
 *
 *  Service (lógica de negocio / aplicación)
 *
 * Su función es separar:
 *
 * - La lógica HTTP (controller)
 * - De la lógica de datos (model)
 *
 * Esto mejora:
 *
 * - Mantenibilidad
 * - Testabilidad
 * - Escalabilidad
 *
 * ------------------------------------------------------------
 *
 *  NOTAS IMPORTANTES
 *
 * - No maneja HTTP (eso es responsabilidad del controller)
 * - No define rutas
 * - No contiene lógica de presentación
 *
 * - Se enfoca únicamente en:
 *   👉 reglas de acceso y manipulación de datos
 *
 * - En producción se podría extender con:
 *   - Validaciones de negocio complejas
 *   - Transacciones
 *   - Auditoría
 *
 * ============================================================
 */

export const createProfile = async (data: Partial<IProfile>) => {
  try {
    const profile = new Profile(data);
    return await profile.save();
  } catch (error) {
    throw error;
  }
};

export const getProfiles = async () => {
  return await Profile.find({ isActive: true }).sort({ createdAt: -1 });
};


export const getProfileById = async (id: string) => {
  return await Profile.findOne({ _id: id, isActive: true });
};


export const updateProfileById = async (id: string, data: Partial<IProfile>) => {
  return await Profile.findOneAndUpdate(
    { _id: id, isActive: true },
    data,
    { new: true, runValidators: true }
  );
};

export const deleteProfileById = async (id: string) => {
  return await Profile.findOneAndUpdate(
    { _id: id, isActive: true },
    { isActive: false },
    { new: true }
  );
};