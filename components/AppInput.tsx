import { TextInput, TextInputProps } from 'react-native';
import { colors } from '@/theme/colors';
import { spacing } from '@/theme/spacing';

// Componente reutilizable para campos de texto
// Recibe todas las propiedades que acepta un TextInput normal
export function AppInput(props: TextInputProps) {
    return (
        <TextInput
            {...props}
            // {...props} permite pasar cualquier propiedad como:
            // value, onChangeText, placeholder, keyboardType, etc.

            style={[
                {
                    borderWidth: 1, // Borde del input
                    borderColor: colors.border, // Color del borde definido en el tema
                    padding: spacing.sm, // Espaciado interno
                    borderRadius: 6, // Bordes redondeados
                    marginBottom: spacing.sm, // Separación entre inputs
                    color: colors.text, // Color del texto que escribe el usuario
                },
                props.style,
                // Permite agregar estilos personalizados desde afuera
                // sin romper el diseño base del sistema
            ]}

            // Color del texto que aparece como placeholder
            placeholderTextColor={colors.textSecondary}
        />
    );
}
