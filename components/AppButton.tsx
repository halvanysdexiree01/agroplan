import { colors } from '@/theme/colors';
import { spacing } from '@/theme/spacing';
import { StyleSheet, Text, TouchableOpacity } from 'react-native';

// Define los tipos de botón que existen en la aplicación
// Esto permite cambiar el color según el contexto (normal, peligro, secundario)
type Variant = 'primary' | 'danger' | 'secondary';

// Propiedades que recibe el botón
interface AppButtonProps {
    title: string; // Texto que se mostrará en el botón
    onPress: () => void; // Función que se ejecuta al presionar el botón
    variant?: Variant; // Tipo de botón (opcional)
}

// Componente reutilizable para todos los botones del sistema
export function AppButton({
    title,
    onPress,
    variant = 'primary', // Si no se especifica, será primario por defecto
}: AppButtonProps) {
    return (
        <TouchableOpacity
            // Aplica el estilo base y además el estilo según el variant
            style={[styles.button, styles[variant]]}
            onPress={onPress} // Acción principal del botón
            activeOpacity={0.8} // Hace que se vea ligeramente transparente al tocarlo
        >
            <Text
                style={[
                    styles.text,
                    // Si es secondary cambia el color del texto
                    variant === 'secondary' && styles.textSecondary
                ]}
            >
                {title}
            </Text>
        </TouchableOpacity>
    );
}


// Estilos centralizados del botón
const styles = StyleSheet.create({
    // Estilo base que todos los botones comparten
    button: {
        paddingVertical: spacing.md,
        borderRadius: 10,
        alignItems: 'center',
        marginTop: spacing.md,
    },

    // Variante principal (uso general)
    primary: {
        backgroundColor: colors.primary,
    },

    // Variante de peligro (usado normalmente para eliminar)
    danger: {
        backgroundColor: colors.danger,
    },

    // Variante secundaria (acciones alternativas como cancelar)
    secondary: {
        backgroundColor: colors.summaryYellow,
    },

    // Estilo base del texto del botón
    text: {
        color: '#FFFFFF',
        fontWeight: 'bold',
    },

    // Texto oscuro cuando el fondo es claro (secondary)
    textSecondary: {
        color: '#000000',
    },
});
