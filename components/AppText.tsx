import { Text, StyleSheet, TextProps } from 'react-native';
import { colors } from '@/theme/colors';
import { typography } from '@/theme/typography';

// Variantes de texto disponibles en la aplicación
// Esto permite mantener consistencia tipográfica
type Variant = 'title' | 'subtitle' | 'body' | 'small';

// Extiende las propiedades normales de Text
interface AppTextProps extends TextProps {
    variant?: Variant; // Tipo de texto (opcional)
}

// Componente reutilizable para manejar todos los textos del sistema
export function AppText({
    variant = 'body', // Si no se especifica, usa body por defecto
    style,
    children,
    ...props
}: AppTextProps) {
    return (
        <Text
            // Combina:
            // 1. Estilo base
            // 2. Estilo según la variante
            // 3. Estilo personalizado si se envía
            style={[styles.base, styles[variant], style]}
            {...props}
        >
            {children}
        </Text>
    );
}

const styles = StyleSheet.create({
    // Estilo base común para todos los textos
    base: {
        color: colors.textPrimary,
    },

    // Título principal (pantallas, encabezados)
    title: {
        fontSize: typography.title,
        fontWeight: 'bold',
        marginBottom: 8,
    },

    // Subtítulo (secciones internas)
    subtitle: {
        fontSize: typography.subtitle,
        fontWeight: '600',
        marginBottom: 4,
    },

    // Texto normal del sistema
    body: {
        fontSize: typography.body,
    },

    // Texto pequeño (notas, información secundaria)
    small: {
        fontSize: typography.small,
        color: colors.textSecondary,
    },
});
