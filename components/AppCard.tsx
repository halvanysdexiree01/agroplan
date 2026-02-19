import { View, StyleSheet, ViewStyle } from 'react-native';
import { colors } from '@/theme/colors';
import { spacing } from '@/theme/spacing';

// Propiedades que recibe el componente AppCard
interface AppCardProps {
    children: React.ReactNode;
    // children representa cualquier contenido que se coloque dentro del componente
    // Por ejemplo: textos, botones, inputs, etc.

    style?: ViewStyle | ViewStyle[];
    // Permite enviar estilos adicionales desde afuera
    // Puede ser un solo estilo o un arreglo de estilos
}

// Componente reutilizable tipo tarjeta visual
export function AppCard({ children, style }: AppCardProps) {
    return (
        // Combina el estilo base de la tarjeta con estilos personalizados si se envían
        <View style={[styles.card, style]}>
            {children}
        </View>
    );
}

// Estilos del componente
const styles = StyleSheet.create({
    card: {
        borderWidth: 1, // Borde fino alrededor de la tarjeta
        borderColor: colors.border, // Color del borde definido en el tema global
        borderRadius: 12, // Bordes redondeados
        padding: spacing.md, // Espaciado interno
        marginBottom: spacing.md, // Separación entre tarjetas
        backgroundColor: colors.card,
        // Fondo específico para tarjetas
        // Es mejor usar "card" en lugar de "background"
        // para mantener coherencia visual en el sistema
    },
});
