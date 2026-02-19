import { useEffect, useState } from 'react';
import { Alert, ScrollView } from 'react-native';

import DateTimePicker from '@react-native-community/datetimepicker';

import {
  createTareasTable,
  deleteTarea,
  getTareasPorFecha,
  getTodasLasTareas,
  insertTarea,
  updateTarea
} from '../../database/tareas.db.ts';

import { AppButton } from '@/components/AppButton';
import { AppCard } from '@/components/AppCard';
import { AppInput } from '@/components/AppInput';
import { AppText } from '@/components/AppText';

import { colors } from '@/theme/colors';
import { spacing } from '@/theme/spacing';

// Convierte la fecha a formato YYYY-MM-DD para guardarla en la base de datos
function formatDate(date: Date): string {
  return date.toISOString().split('T')[0];
}

// Convierte la fecha a un formato más entendible para el usuario
function formatDateHuman(date: Date): string {
  return date.toLocaleDateString('es-ES', {
    weekday: 'long',
    day: 'numeric',
    month: 'long',
    year: 'numeric',
  });
}

export default function CalendarioScreen() {

  // Estado para el título de la tarea
  const [titulo, setTitulo] = useState('');

  // Estado para la descripción de la tarea
  const [descripcion, setDescripcion] = useState('');

  // Estado para la fecha seleccionada en el calendario
  const [fecha, setFecha] = useState<Date>(new Date());

  // Controla si el DatePicker se muestra o no
  const [mostrarPicker, setMostrarPicker] = useState(false);

  // Guarda las tareas del día seleccionado
  const [tareas, setTareas] = useState<any[]>([]);

  // Guarda todas las tareas registradas (historial completo)
  const [historial, setHistorial] = useState<any[]>([]);

  // Guarda el id de la tarea que se está editando (si es null es una nueva)
  const [editandoId, setEditandoId] = useState<number | null>(null);

  // Se ejecuta una sola vez cuando la pantalla se monta
  useEffect(() => {
    createTareasTable(); // Crea la tabla en SQLite si no existe
    cargarTareasDelDia(formatDate(fecha)); // Carga las tareas del día actual
    cargarHistorial(); // Carga todo el historial
  }, []);

  // Obtiene las tareas filtradas por fecha (SELECT por fecha)
  const cargarTareasDelDia = (fechaTexto: string) => {
    getTareasPorFecha(fechaTexto, data => setTareas(data));
  };

  // Obtiene todas las tareas de la base de datos (SELECT general)
  const cargarHistorial = () => {
    getTodasLasTareas(data => setHistorial(data));
  };

  // Función principal para guardar o actualizar una tarea
  const guardarTarea = () => {

    // Si no hay título no guarda nada (validación básica)
    if (!titulo) return;

    // Si existe editandoId significa que estamos haciendo un UPDATE
    if (editandoId) {
      updateTarea(
        editandoId,
        titulo,
        descripcion,
        formatDate(fecha),
        () => {
          // Después de actualizar limpia el formulario
          setEditandoId(null);
          setTitulo('');
          setDescripcion('');
          cargarTareasDelDia(formatDate(fecha)); // Refresca tareas del día
          cargarHistorial(); // Refresca historial general
        }
      );
    } else {
      // Si no está editando, hace un INSERT (nueva tarea)
      insertTarea(
        titulo,
        descripcion,
        formatDate(fecha),
        () => {
          // Limpia el formulario después de guardar
          setTitulo('');
          setDescripcion('');
          cargarTareasDelDia(formatDate(fecha));
          cargarHistorial();
        }
      );
    }
  };

  // Muestra alerta de confirmación antes de eliminar (DELETE)
  const confirmarEliminacion = (id: number) => {
    Alert.alert(
      'Confirmar eliminación',
      '¿Está seguro que desea eliminar esta actividad?',
      [
        { text: 'Cancelar', style: 'cancel' },
        {
          text: 'Eliminar',
          style: 'destructive',
          onPress: () => {
            // Ejecuta DELETE en la base de datos
            deleteTarea(id, () => {
              cargarTareasDelDia(formatDate(fecha));
              cargarHistorial();
            });
          },
        },
      ]
    );
  };

  return (
    <ScrollView
      style={{ flex: 1, backgroundColor: colors.background }}
      contentContainerStyle={{ padding: spacing.md }}
    >
      <AppText variant="title">
        Calendario de tareas
      </AppText>

      {/* Muestra la fecha actual en formato legible */}
      <AppText variant="subtitle">
        📅 {formatDateHuman(fecha)}
      </AppText>

      {/* Botón para mostrar el selector de fecha */}
      <AppButton
        title="Ver actividades de otro día"
        onPress={() => setMostrarPicker(true)}
      />

      {/* Selector de fecha del sistema */}
      {mostrarPicker && (
        <DateTimePicker
          value={fecha}
          mode="date"
          display="default"
          onChange={(_, selectedDate) => {
            setMostrarPicker(false);
            if (selectedDate) {
              setFecha(selectedDate); // Cambia la fecha seleccionada
              cargarTareasDelDia(formatDate(selectedDate)); // Carga tareas de esa fecha
            }
          }}
        />
      )}

      {/* Tarjeta para crear o editar actividad */}
      <AppCard>
        <AppText variant="subtitle">
          {editandoId ? 'Editar actividad' : 'Nueva actividad'}
        </AppText>

        <AppInput
          placeholder="Título"
          value={titulo}
          onChangeText={setTitulo}
        />

        <AppInput
          placeholder="Descripción"
          value={descripcion}
          onChangeText={setDescripcion}
        />

        {/* Botón que cambia entre Agregar (INSERT) o Actualizar (UPDATE) */}
        <AppButton
          title={editandoId ? 'Actualizar' : 'Agregar'}
          onPress={guardarTarea}
        />
      </AppCard>

      <AppText variant="subtitle">
        Actividades del día
      </AppText>

      {/* Lista de tareas filtradas por fecha */}
      {tareas.map(tarea => (
        <AppCard key={tarea.id}>
          <AppText>{tarea.titulo}</AppText>
          <AppText>{tarea.descripcion}</AppText>

          {/* Botón para cargar la tarea en modo edición */}
          <AppButton
            title="Editar"
            onPress={() => {
              setEditandoId(tarea.id);
              setTitulo(tarea.titulo);
              setDescripcion(tarea.descripcion);
            }}
          />

          {/* Botón para eliminar la tarea (DELETE con confirmación) */}
          <AppButton
            title="Eliminar"
            variant="danger"
            onPress={() => confirmarEliminacion(tarea.id)}
          />
        </AppCard>
      ))}

      <AppText
        variant="subtitle"
        style={{ marginTop: spacing.lg }}
      >
        Historial general
      </AppText>

      {/* Muestra todas las tareas registradas sin filtrar por fecha */}
      {historial.map(item => (
        <AppCard key={`hist-${item.id}`}>
          <AppText>{item.titulo}</AppText>
          <AppText>{item.descripcion}</AppText>
          <AppText variant="small">
            {item.fecha}
          </AppText>
        </AppCard>
      ))}
    </ScrollView>
  );
}
