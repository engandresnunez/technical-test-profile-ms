import mongoose from "mongoose";


/**
 * ============================================================
 *  ARCHIVO: db.ts (profile-query-service)
 * ============================================================
 *
 *  PROPÓSITO
 * Este archivo se encarga de establecer la conexión con la
 * base de datos MongoDB utilizada por el microservicio
 * "profile-query-service".
 *
 * ------------------------------------------------------------
 *
 *  ¿QUÉ HACE ESTE ARCHIVO?
 *
 * - Inicializa la conexión a MongoDB utilizando Mongoose
 * - Maneja la configuración de conexión mediante variables
 *   de entorno
 * - Controla errores de conexión
 *
 * ------------------------------------------------------------
 *
 *  ¿CÓMO FUNCIONA?
 *
 * Flujo de ejecución:
 *
 * 1. Se obtiene la URI de conexión desde:
 *
 *    MONGO_URI
 *
 * 2. Se establece conexión mediante:
 *
 *    mongoose.connect(MONGO_URI)
 *
 * 3. Si la conexión es exitosa:
 *    → Se imprime un mensaje en consola
 *
 * 4. Si ocurre un error:
 *    → Se captura la excepción
 *    → Se imprime el error
 *    → Se detiene la aplicación (process.exit)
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
 *    - models/profileEvent.model.ts
 *    - services/profile.service.ts
 *
 *  Depende de:
 *    - MongoDB (contenedor Docker o instancia local)
 *
 * ------------------------------------------------------------
 *
 *  CONTEXTO ARQUITECTÓNICO
 *
 * Este archivo pertenece a la capa de:
 *
 *  Infraestructura (conexión a base de datos)
 *
 * Centraliza la conexión para evitar duplicación y mantener
 * consistencia en todo el microservicio.
 *
 * ------------------------------------------------------------
 *
 *  NOTAS IMPORTANTES
 *
 * - La conexión es global dentro del servicio
 * - Debe ejecutarse antes de manejar requests
 * - Si falla, el servicio no debe continuar
 *
 * - En producción se podrían agregar:
 *   - Reintentos automáticos
 *   - Pool de conexiones optimizado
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