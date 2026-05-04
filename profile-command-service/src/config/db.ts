import mongoose from "mongoose";

/**
 * ============================================================
 *  ARCHIVO: db.ts (profile-command-service)
 * ============================================================
 *
 *  PROPÓSITO
 * Este archivo se encarga de establecer la conexión con la
 * base de datos MongoDB utilizada por el microservicio.
 *
 * ------------------------------------------------------------
 *
 *  ¿QUÉ HACE ESTE ARCHIVO?
 *
 * - Inicializa la conexión a MongoDB usando Mongoose
 * - Maneja la configuración de conexión
 * - Gestiona errores de conexión
 *
 * ------------------------------------------------------------
 *
 *  ¿CÓMO FUNCIONA?
 *
 * Flujo de ejecución:
 *
 * 1. Se obtiene la URI de conexión desde variables de entorno:
 *
 *    MONGO_URI
 *
 * 2. Se utiliza Mongoose para conectarse:
 *
 *    mongoose.connect(MONGO_URI)
 *
 * 3. Si la conexión es exitosa:
 *    → Se muestra mensaje en consola indicando conexión exitosa
 *
 * 4. Si ocurre un error:
 *    → Se captura la excepción
 *    → Se muestra error en consola
 *    → Se detiene el proceso (process.exit)
 *
 * ------------------------------------------------------------
 *
 *  RELACIÓN CON OTROS COMPONENTES
 *
 *  Es invocado desde:
 *    - server.ts (al iniciar el microservicio)
 *
 *  Permite funcionamiento de:
 *    - models/profile.model.ts
 *    - services/profile.service.ts
 *
 *  Dependencia externa:
 *    - MongoDB (contenedor Docker o instancia local)
 *
 * ------------------------------------------------------------
 *
 *  CONTEXTO ARQUITECTÓNICO
 *
 * Este archivo pertenece a la capa de:
 *
 *  Infraestructura (acceso a base de datos)
 *
 * Centraliza la configuración de conexión, evitando duplicación
 * en otros archivos.
 *
 * ------------------------------------------------------------
 *
 *  NOTAS IMPORTANTES
 *
 * - La conexión es global para todo el microservicio
 * - Debe ejecutarse antes de manejar requests
 * - Si falla, el servicio no debe continuar
 *
 * - En producción se podrían agregar:
 *   - Reintentos automáticos
 *   - Pooling avanzado
 *   - Logs estructurados
 *
 * ============================================================
 */

export const connectDB = async () => {
  try {
    const conn = await mongoose.connect(process.env.MONGO_URI as string);

    console.log(`MongoDB connected: ${conn.connection.host}`);
  } catch (error) {
    console.error("MongoDB connection error:", error);
    process.exit(1);
  }
};