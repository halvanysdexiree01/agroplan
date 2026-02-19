import { colors } from "@/theme/colors";
import { Ionicons } from "@expo/vector-icons";
import { Tabs } from "expo-router";

// Este componente define la navegación principal de la aplicación.
// Aquí se configuran las pestañas inferiores (Tab Bar)
// y el diseño general del encabezado superior.
export default function TabsLayout() {
  return (
    <Tabs
      screenOptions={{
        // CONFIGURACIÓN GENERAL DEL HEADER (barra superior)

        /* HEADER SUPERIOR */
        headerStyle: {
          // Define el color de fondo del encabezado
          backgroundColor: colors.primary,
        },
        headerTitleAlign: "center",
        // Color del texto y del botón de retroceso
        headerTintColor: "#FFFFFF",
        headerTitleStyle: {
          // Hace que el título sea más visible
          fontWeight: "bold",
        },

        /* TAB BAR INFERIOR */
        tabBarStyle: {
          // Fondo de la barra inferior
          backgroundColor: "#FFFFFF",
          // Línea superior de separación
          borderTopColor: colors.border,
          paddingBottom: 8,   // 🔼 sube visualmente la barra
          paddingTop: 6,
        },
        // Color del icono y texto cuando la pestaña está activa
        tabBarActiveTintColor: colors.primary,
        // Color cuando la pestaña no está seleccionada
        tabBarInactiveTintColor: colors.textSecondary,
        tabBarLabelStyle: {
          // Tamaño del texto debajo del icono
          fontSize: 12,
        },
      }}
    >
      {/* Pantalla principal o inicio de la app */}
      <Tabs.Screen
        name="index"
        options={{
          title: "Inicio",
          // Icono que representa esta sección
          tabBarIcon: ({ color, size }) => (
            <Ionicons name="home" size={size} color={color} />
          ),
        }}
      />

      {/* Módulo de Parcelas */}
      <Tabs.Screen
        name="parcelas"
        options={{
          title: "Parcelas",
          // Icono relacionado con mapas o terreno
          tabBarIcon: ({ color, size }) => (
            <Ionicons name="map" size={size} color={color} />
          ),
        }}
      />

      {/* Módulo de Cultivos */}
      <Tabs.Screen
        name="cultivos"
        options={{
          title: "Cultivos",
          // Icono de hoja representando plantas o siembras
          tabBarIcon: ({ color, size }) => (
            <Ionicons name="leaf" size={size} color={color} />
          ),
        }}
      />

      {/* Módulo de Calendario agrícola */}
      <Tabs.Screen
        name="calendario"
        options={{
          title: "Calendario",
          // Icono de calendario para organización de tareas
          tabBarIcon: ({ color, size }) => (
            <Ionicons name="calendar" size={size} color={color} />
          ),
        }}
      />

      {/* Módulo de Finanzas */}
      <Tabs.Screen
        name="finanzas"
        options={{
          title: "Finanzas",
          // Icono de dinero para ingresos y gastos
          tabBarIcon: ({ color, size }) => (
            <Ionicons name="cash" size={size} color={color} />
          ),
        }}
      />
    </Tabs>
  );
}
