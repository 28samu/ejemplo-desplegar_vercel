// 'use client' le dice a Next.js que este componente se ejecutará en el navegador (cliente), lo que nos permite usar hooks como useState y useEffect.
'use client';

// Importamos useState (para guardar datos) y useEffect (para ejecutar código al cargar la página) desde la librería React.
import { useState, useEffect } from 'react';

// Definimos el componente principal de nuestra página llamado Home.
export default function Home() {
  // Creamos un estado llamado 'mensaje' para guardar lo que nos responda el backend. 'setMensaje' es la función para actualizarlo. Iniciamos con "Cargando...".
  const [mensaje, setMensaje] = useState("Cargando...");

  // useEffect se ejecuta automáticamente cuando el componente aparece en la pantalla por primera vez (gracias al arreglo vacío [] al final).
  useEffect(() => {
    // Definimos una función asíncrona para pedir (fetch) los datos al backend.
    const obtenerDatos = async () => {
      try {
        // Hacemos la petición a nuestra ruta local de la API que creamos (/api/hello).
        const respuesta = await fetch('/api/hello');
        
        // Convertimos la respuesta que viene del backend a un objeto JavaScript (JSON).
        const datos = await respuesta.json();
        
        // Actualizamos nuestro estado 'mensaje' con el texto que vino del backend.
        setMensaje(datos.mensaje);
      } catch (error) {
        // Si hay un error (como que el servidor esté apagado), mostramos esto.
        setMensaje("Error al conectar con el backend");
      }
    };

    // Ejecutamos la función que acabamos de definir arriba.
    obtenerDatos();
  }, []); // El arreglo vacío significa "solo ejecuta esto una vez al cargar la página".

  // Retornamos el código HTML (JSX) que se mostrará en la pantalla.
  return (
    // Creamos un contenedor centrado con estilos básicos usando Tailwind CSS (que viene integrado con Next.js).
    <main className="flex min-h-screen flex-col items-center justify-center p-24 bg-gray-100">
      
      {/* Tarjeta blanca para mostrar la información */}
      <div className="bg-white p-8 rounded-lg shadow-md text-center">
        
        {/* Título de la página */}
        <h1 className="text-3xl font-bold mb-4 text-blue-600">Mi Primera App Fullstack</h1>
        
        {/* Mostramos el mensaje que trajimos desde el backend */}
        <p className="text-xl text-gray-800">
          Mensaje del servidor: <span className="font-semibold text-green-600">{mensaje}</span>
        </p>
        
      </div>
    </main>
  );
}
