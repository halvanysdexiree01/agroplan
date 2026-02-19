import { View, Text, StyleSheet } from 'react-native';
import { colors } from '@/theme/colors';

// Propiedades que recibe el badge
interface MarkerBadgeProps {
    text: string; // Texto que se mostrará dentro de la etiqueta
}

// Componente reutilizable para mostrar pequeñas etiquetas
// Generalmente usado para identificar marcadores en el módulo de Parcela
export function MarkerBadge({ text }: MarkerBadgeProps) {
    return (
        <View style={styles.container}>
            {/* Texto interno del badge */}
            <Text style={styles.text}>{text}</Text>
        </View>
    );
}

const styles = StyleSheet.create({
    // Contenedor del badge
    container: {
        backgroundColor: colors.card, // Fondo coherente con el sistema
        borderColor: colors.primary, // Borde resaltado con color principal
        borderWidth: 1, // Borde fino
        borderRadius: 4, // Bordes ligeramente redondeados
        paddingHorizontal: 4, // Espaciado horizontal interno
        paddingVertical: 2, // Espaciado vertical interno
    },

    // Estilo del texto interno
    text: {
        fontSize: 10, // Tamaño pequeño para etiquetas
        color: colors.textPrimary, // Color principal del texto
    },
});
