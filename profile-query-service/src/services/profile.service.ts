import Profile from "../models/profile.model";

/**
 * ============================================================
 *  ARCHIVO: profile.service.ts (profile-query-service)
 * ============================================================
 *
 *  PROPÓSITO
 * Este archivo contiene la lógica de acceso a datos para consultas
 * de perfiles dentro del microservicio "profile-query-service".
 *
 * Actúa como intermediario entre los controladores (HTTP layer)
 * y el modelo de datos (Mongoose).
 *
 * ------------------------------------------------------------
 *
 *  ¿QUÉ HACE ESTE ARCHIVO?
 *
 * - Ejecuta consultas sobre perfiles almacenados en MongoDB
 * - Encapsula la lógica de acceso a datos de lectura
 * - Proporciona funciones reutilizables para controladores
 *
 * ------------------------------------------------------------
 *
 *  ¿CÓMO FUNCIONA?
 *
 * Este service expone funciones como:
 *
 * - getProfiles()
 *   → Obtiene todos los perfiles
 *
 * - getProfileById(id)
 *   → Obtiene un perfil específico por ID
 *
 * Flujo típico:
 *
 * Controller → Service → Model → MongoDB
 *
 * 1. El controlador recibe una solicitud HTTP
 * 2. Invoca este service
 * 3. El service consulta el modelo
 * 4. Se retorna la información al controlador
 *
 * ------------------------------------------------------------
 *
 *  DIFERENCIA CON COMMAND SERVICE
 *
 * Este service:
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
 * - Command Service → escritura
 * - Query Service   → lectura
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
 *  Puede trabajar en conjunto con:
 *    - controllers/internal.controller.ts (para sincronización)
 *
 * ------------------------------------------------------------
 *
 *  CONTEXTO ARQUITECTÓNICO
 *
 * Este archivo pertenece a la capa de:
 *
 *  Service (lógica de acceso a datos)
 *
 * Su función es separar:
 *
 * - La lógica HTTP (controller)
 * - De la interacción con la base de datos (model)
 *
 * ------------------------------------------------------------
 *
 *  NOTAS IMPORTANTES
 *
 * - No contiene lógica de negocio compleja
 * - No maneja HTTP directamente
 * - No define rutas
 *
 * - Está optimizado para:
 *    consultas eficientes
 *
 * - En arquitecturas más avanzadas:
 *   - Podría usar modelos optimizados para lectura
 *   - Podría incluir caché (Redis)
 *
 * ============================================================
 */

// Obtener todos los perfiles
export const getAllProfiles = async (
  page: number,
  limit: number
) => {
  const skip = (page - 1) * limit;

  const profiles = await Profile.find()
    .skip(skip)
    .limit(limit);

  const total = await Profile.countDocuments();

  return {
    profiles,
    total
  };
};

// Obtener perfil por ID
export const getProfileById = async (id: string) => {
  return await Profile.findById(id);
};