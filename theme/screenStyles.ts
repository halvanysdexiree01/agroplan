import { StyleSheet } from "react-native";
import { colors } from "./colors";
import { spacing } from "./spacing";

// Estilos reutilizables para distintas pantallas del sistema
// Sirven para mantener coherencia visual en toda la app
export const screenStyles = StyleSheet.create({

    centerText: {
        textAlign: "center",
    },

    // Contenedor usado para descripciones debajo de títulos
    // Agrega separación superior y padding lateral
    descriptionContainer: {
        marginTop: spacing.md,
        paddingHorizontal: spacing.md,
    },

    // Estilo para textos descriptivos en pantallas
    descriptionText: {
        lineHeight: 22,
        color: colors.textPrimary,
    },

    cardCenterContent: {
        alignItems: "center",
    },

    // Estilo para títulos de sección dentro de una pantalla
    // Mantiene separación uniforme entre bloques
    sectionTitle: {
        marginTop: spacing.lg,
        marginBottom: spacing.md,
    },
});
