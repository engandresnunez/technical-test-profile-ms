import mongoose from "mongoose";

/**
 * ============================================================
 *  ARCHIVO: validators.ts (profile-command-service)
 * ============================================================
 *
 *  PROPÓSITO
 * Este archivo contiene funciones utilitarias de validación
 * reutilizables dentro del microservicio.
 *
 * Su objetivo es centralizar validaciones comunes para evitar
 * duplicación de lógica en múltiples archivos.
 *
 * ------------------------------------------------------------
 *
 *  ¿QUÉ HACE ESTE ARCHIVO?
 *
 * - Define funciones de validación independientes
 * - Permite verificar formatos de datos antes de procesarlos
 *
 * Ejemplo actual:
 *
 *  isValidObjectId(id)
 *    → Verifica si un string es un ObjectId válido de MongoDB
 *
 * ------------------------------------------------------------
 *
 *  ¿CÓMO FUNCIONA?
 *
 * La función:
 *
 * - Recibe un valor (ej: id)
 * - Utiliza utilidades de Mongoose para validar el formato
 * - Retorna:
 *
 *    true  → si es válido
 *    false → si es inválido
 *
 * ------------------------------------------------------------
 *
 *  RELACIÓN CON OTROS COMPONENTES
 *
 *  Es utilizado por:
 *    - controllers/profile.controller.ts
 *
 *  Ayuda a:
 *    - Validar parámetros antes de consultas a la base de datos
 *
 *  Previene:
 *    - Errores por IDs mal formados
 *    - Consultas innecesarias a MongoDB
 *
 * ------------------------------------------------------------
 *
 *  CONTEXTO ARQUITECTÓNICO
 *
 * Este archivo pertenece a la capa de:
 *
 *  Utilidades (helpers / funciones reutilizables)
 *
 * Se utiliza para mantener el código:
 *
 * - Limpio
 * - Reutilizable
 * - Desacoplado
 *
 * ------------------------------------------------------------
 *
 *  NOTAS IMPORTANTES
 *
 * - No contiene lógica de negocio
 * - No depende de controladores
 * - Puede ser reutilizado en otros módulos
 *
 * - En el futuro se pueden agregar:
 *   - Validación de emails
 *   - Validación de teléfonos
 *   - Validaciones de payload completas
 *
 * ============================================================
 */

export const isValidObjectId = (id: string): boolean => {
  return mongoose.Types.ObjectId.isValid(id);
};