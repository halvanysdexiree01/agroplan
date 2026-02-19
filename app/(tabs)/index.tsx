// Hook de expo-router que permite ejecutar código cada vez que la pantalla vuelve a estar activa
import { useFocusEffect } from "expo-router";

// Librería para trabajar con base de datos SQLite local en Expo
import * as SQLite from "expo-sqlite";

// Hooks de React: useState para manejar estados y useCallback para memorizar funciones
import { useCallback, useState } from "react";

// Para permitir desplazamiento
// y View para agrupar elementos en pantalla
import { ScrollView, View } from "react-native";


import { AppCard } from "@/components/AppCard";
import { AppText } from "@/components/AppText";
import { colors } from "@/theme/colors";
import { screenStyles } from "@/theme/screenStyles";
import { spacing } from "@/theme/spacing";

// Se abre la base de datos principal del proyecto
const db = SQLite.openDatabaseSync("agroplan.db");

export default function InicioScreen() {

  // Guarda la cantidad total de cultivos registrados
  const [totalCultivos, setTotalCultivos] = useState(0);

  // Guarda la cantidad total de tareas registradas
  const [totalTareas, setTotalTareas] = useState(0);

  // Guarda la cantidad total de movimientos financieros
  const [totalFinanzas, setTotalFinanzas] = useState(0);

  // useFocusEffect se ejecuta cada vez que la pantalla vuelve a estar activa
  // Esto permite que el resumen se actualice automáticamente
  useFocusEffect(
    useCallback(() => {
      cargarResumen();
    }, [])
  );

  // Función que consulta la base de datos para obtener los totales
  const cargarResumen = () => {

    // SELECT COUNT(*) cuenta cuántos registros existen en la tabla cultivos
    try {
      const cultivos = db.getFirstSync(
        "SELECT COUNT(*) as total FROM cultivos"
      );
      setTotalCultivos(cultivos?.total ?? 0);
    } catch {
      setTotalCultivos(0);
    }

    // SELECT COUNT(*) cuenta cuántas tareas hay registradas
    try {
      const tareas = db.getFirstSync(
        "SELECT COUNT(*) as total FROM tareas"
      );
      setTotalTareas(tareas?.total ?? 0);
    } catch {
      setTotalTareas(0);
    }

    // SELECT COUNT(*) cuenta todos los movimientos financieros
    try {
      const finanzas = db.getFirstSync(
        "SELECT COUNT(*) as total FROM finanzas"
      );
      setTotalFinanzas(finanzas?.total ?? 0);
    } catch {
      setTotalFinanzas(0);
    }
  };

  return (
    <ScrollView
      style={{ flex: 1, backgroundColor: colors.background }}
      contentContainerStyle={{ padding: spacing.lg }}
    >
      {/* TITULO PRINCIPAL DE LA APLICACIÓN */}
      <AppText variant="title" style={screenStyles.centerText}>
        Bienvenido a AgroPlan
      </AppText>

      {/* SUBTITULO DESCRIPTIVO DEL PROYECTO */}
      <AppText variant="subtitle" style={screenStyles.centerText}>
        Aplicación móvil para la planificación y control
        de parcelas agrícolas en el municipio Pedraza
        del estado Barinas
      </AppText>

      {/* DESCRIPCIÓN GENERAL DEL SISTEMA */}
      <View style={screenStyles.descriptionContainer}>
        <AppText style={screenStyles.descriptionText}>
          AgroPlan permite organizar cultivos, tareas agrícolas y movimientos
          financieros de forma sencilla, sin conexión a internet.
        </AppText>
      </View>

      {/* DESCRIPCIÓN DE CADA MÓDULO */}
      <View style={screenStyles.descriptionContainer}>
        <AppText style={screenStyles.descriptionText}>
          🏡 Parcelas: Permite visualizar el terreno y agregar marcadores
          personalizados.
        </AppText>
      </View>

      <View style={screenStyles.descriptionContainer}>
        <AppText style={screenStyles.descriptionText}>
          🌱 Cultivos: Registro y control de los cultivos sembrados.
        </AppText>
      </View>

      <View style={screenStyles.descriptionContainer}>
        <AppText style={screenStyles.descriptionText}>
          📅 Calendario: Organización de tareas agrícolas programadas.
        </AppText>
      </View>

      <View style={screenStyles.descriptionContainer}>
        <AppText style={screenStyles.descriptionText}>
          💰 Finanzas: Control de ingresos y gastos agrícolas.
        </AppText>
      </View>

      {/* SECCIÓN DE RESUMEN GENERAL */}
      <AppText
        variant="subtitle"
        style={screenStyles.sectionTitle}
      >
        Resumen general
      </AppText>

      {/* Tarjeta que muestra el total de cultivos */}
      <AppCard
        style={{ backgroundColor: colors.summaryGreen }}
      >
        <View style={screenStyles.cardCenterContent}>
          <AppText variant="subtitle">🌱 Cultivos</AppText>
          <AppText>Total registrados: {totalCultivos}</AppText>
        </View>
      </AppCard>

      {/* Tarjeta que muestra el total de tareas */}
      <AppCard
        style={{ backgroundColor: colors.summaryBlue }}
      >
        <View style={screenStyles.cardCenterContent}>
          <AppText variant="subtitle">📅 Tareas</AppText>
          <AppText>Total programadas: {totalTareas}</AppText>
        </View>
      </AppCard>

      {/* Tarjeta que muestra el total de movimientos financieros */}
      <AppCard
        style={{ backgroundColor: colors.summaryYellow }}
      >
        <View style={screenStyles.cardCenterContent}>
          <AppText variant="subtitle">💰 Finanzas</AppText>
          <AppText>Total movimientos: {totalFinanzas}</AppText>
        </View>
      </AppCard>

    </ScrollView>
  );
}
