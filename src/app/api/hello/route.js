// Importamos NextResponse de Next.js, que es una herramienta para enviar respuestas al cliente (navegador).
import { NextResponse } from 'next/server';

// Definimos una función asíncrona llamada GET, que se ejecuta cuando alguien hace una petición GET a esta ruta (/api/hello).
export async function GET() {
  // Creamos un objeto de datos que queremos enviar como respuesta (nuestro backend sencillo).
  const datos = {
    mensaje: "¡Hola desde el backend!",
    estado: "Exitoso"
  };

  // Usamos NextResponse.json para convertir nuestro objeto en formato JSON y enviarlo al cliente.
  return NextResponse.json(datos);
}
