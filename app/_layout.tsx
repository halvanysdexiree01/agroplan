import { Stack } from "expo-router";

/**
 * - NO inicializa base de datos
 * - NO ejecuta lógica
 * - Solo define navegación
 */
export default function RootLayout() {

  // Este componente define la estructura principal de navegación tipo Stack.
  // Un Stack permite navegar entre pantallas como si fueran páginas,
  // una encima de otra (como una pila).

  return (
    <Stack
      screenOptions={{
        // Oculta el header superior en todas las pantallas que
        // estén dentro de este layout.
        // Esto es útil porque el diseño principal usa Tabs,
        // y que no aparezcan dos encabezados.
        headerShown: false,
      }}
    />
  );
}