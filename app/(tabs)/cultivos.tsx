import { useEffect, useState } from 'react';
import { Alert, ScrollView } from 'react-native';

import {
  createCultivosTable,
  deleteCultivo,
  getCultivos,
  insertCultivo,
  updateCultivo
} from '../../database/cultivos.db.ts';

import { AppButton } from '@/components/AppButton';
import { AppCard } from '@/components/AppCard';
import { AppInput } from '@/components/AppInput';
import { AppText } from '@/components/AppText';

import { colors } from '@/theme/colors';
import { spacing } from '@/theme/spacing';

export default function CultivosScreen() {

  // Estado para el nombre del cultivo (ej: Tomate, Maíz)
  const [nombre, setNombre] = useState('');

  // Estado para el tipo o destino del cultivo (Venta o Consumo)
  const [tipo, setTipo] = useState('');

  // Estado para la fecha de inicio del cultivo
  const [fechaInicio, setFechaInicio] = useState('');

  // Guarda la lista de cultivos obtenidos desde SQLite
  const [cultivos, setCultivos] = useState<any[]>([]);

  // Guarda el id del cultivo que se está editando (si es null es uno nuevo)
  const [editandoId, setEditandoId] = useState<number | null>(null);

  // Se ejecuta cuando la pantalla se abre por primera vez
  useEffect(() => {
    createCultivosTable(); // Crea la tabla en la base de datos si no existe
    cargarCultivos(); // Hace un SELECT para traer todos los cultivos
  }, []);

  // Obtiene todos los cultivos registrados (SELECT)
  const cargarCultivos = () => {
    getCultivos(data => {
      setCultivos(data);
    });
  };

  // Función principal para guardar o actualizar un cultivo
  const guardarCultivo = () => {

    // Si existe editandoId significa que se hará un UPDATE
    if (editandoId) {
      updateCultivo(editandoId, nombre, tipo, fechaInicio, () => {
        resetFormulario(); // Limpia los campos después de actualizar
        cargarCultivos(); // Recarga la lista actualizada
      });
    } else {
      // Si no está editando, se hace un INSERT (nuevo registro)
      insertCultivo(nombre, tipo, fechaInicio, () => {
        resetFormulario(); // Limpia los campos después de insertar
        cargarCultivos(); // Refresca la lista
      });
    }
  };

  // Limpia el formulario y sale del modo edición
  const resetFormulario = () => {
    setNombre('');
    setTipo('');
    setFechaInicio('');
    setEditandoId(null);
  };

  // Muestra alerta antes de eliminar un cultivo (DELETE)
  const confirmarEliminacion = (id: number) => {
    Alert.alert(
      'Confirmar eliminación',
      '¿Está seguro que desea eliminar este cultivo?',
      [
        { text: 'Cancelar', style: 'cancel' },
        {
          text: 'Eliminar',
          style: 'destructive',
          onPress: () => {
            // Ejecuta DELETE en la base de datos y luego actualiza la lista
            deleteCultivo(id, cargarCultivos);
          }
        }
      ]
    );
  };

  // Carga los datos del cultivo seleccionado en el formulario para editarlo
  const iniciarEdicion = (cultivo: any) => {
    setNombre(cultivo.nombre);
    setTipo(cultivo.tipo);
    setFechaInicio(cultivo.fechaInicio || '');
    setEditandoId(cultivo.id);
  };

  return (
    <ScrollView
      style={{ flex: 1, backgroundColor: colors.background }}
      contentContainerStyle={{ padding: spacing.md }}
    >
      <AppText variant="title">
        Mis Cultivos
      </AppText>

      {/* Tarjeta que contiene el formulario */}
      <AppCard>
        <AppText variant="subtitle">
          {editandoId ? 'Editar cultivo' : 'Nuevo cultivo'}
        </AppText>

        <AppInput
          placeholder="Cultivo (ej: Tomate)"
          value={nombre}
          onChangeText={setNombre}
        />

        <AppInput
          placeholder="Destino (Venta / Consumo)"
          value={tipo}
          onChangeText={setTipo}
        />

        <AppInput
          placeholder="Fecha de inicio (Día-Mes-Año)"
          value={fechaInicio}
          keyboardType="numeric"
          onChangeText={(text) => {
            // Filtra el texto para permitir solo números y guiones
            const textoFiltrado = text.replace(/[^0-9-]/g, '');
            setFechaInicio(textoFiltrado);
          }}
        />

        {/* Botón que cambia entre Insertar o Actualizar */}
        <AppButton
          title={editandoId ? 'Actualizar cultivo' : 'Agregar cultivo'}
          onPress={guardarCultivo}
        />
      </AppCard>

      <AppText
        variant="subtitle"
        style={{ marginBottom: spacing.sm }}
      >
        Lista de cultivos
      </AppText>

      {/* Lista dinámica de cultivos guardados */}
      {cultivos.map(cultivo => (
        <AppCard key={cultivo.id}>
          <AppText>
            <AppText variant="subtitle">Cultivo:</AppText>{' '}
            {cultivo.nombre}
          </AppText>

          <AppText>
            <AppText variant="subtitle">Destino:</AppText>{' '}
            {cultivo.tipo}
          </AppText>

          <AppText>
            <AppText variant="subtitle">Fecha de inicio:</AppText>{' '}
            {cultivo.fechaInicio}
          </AppText>

          {/* Botón para cargar datos en modo edición */}
          <AppButton
            title="Editar"
            onPress={() => iniciarEdicion(cultivo)}
          />

          {/* Botón para eliminar (DELETE con confirmación previa) */}
          <AppButton
            title="Eliminar"
            variant="danger"
            onPress={() => confirmarEliminacion(cultivo.id)}
          />
        </AppCard>
      ))}
    </ScrollView>
  );
}
