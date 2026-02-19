import { useEffect, useState } from 'react';
import {
  Alert,
  Image,
  TouchableOpacity,
  View
} from 'react-native';

import * as ImagePicker from 'expo-image-picker';

import { AppButton } from '@/components/AppButton';
import { AppCard } from '@/components/AppCard';
import { AppInput } from '@/components/AppInput';
import { AppText } from '@/components/AppText';
import { MarkerBadge } from '@/components/MarkerBadge';
import { colors } from '@/theme/colors';
import { spacing } from '@/theme/spacing';

import {
  createParcelaTables,
  deleteMarcador,
  getMarcadores,
  getParcelaImage,
  insertMarcador,
  saveParcelaImage,
  updateMarcador
} from '../../database/parcela.db.ts';

export default function ParcelasScreen() {

  // Guarda la URI de la imagen del terreno seleccionada
  const [imageUri, setImageUri] = useState<string | null>(null);

  // Lista de marcadores guardados en la base de datos
  const [marcadores, setMarcadores] = useState<any[]>([]);

  // Texto que se mostrará dentro del marcador
  const [textoMarcador, setTextoMarcador] = useState('');

  // Punto donde el usuario tocó la imagen (coordenadas X y Y)
  const [pendingPoint, setPendingPoint] =
    useState<{ x: number; y: number } | null>(null);

  // Guarda el id del marcador que se está editando
  const [editingId, setEditingId] =
    useState<number | null>(null);

  // Se ejecuta al cargar la pantalla
  useEffect(() => {
    createParcelaTables(); // Crea las tablas necesarias si no existen

    // Obtiene la imagen guardada previamente (SELECT)
    getParcelaImage(uri => {
      setImageUri(uri);
    });

    cargarMarcadores(); // Carga todos los marcadores guardados (SELECT)
  }, []);

  // Obtiene todos los marcadores registrados en la base de datos
  const cargarMarcadores = () => {
    getMarcadores(data => {
      setMarcadores(data);
    });
  };

  // Permite seleccionar una imagen desde la galería
  const seleccionarImagen = async () => {
    const result = await ImagePicker.launchImageLibraryAsync({
      mediaTypes: ['images'],
      quality: 1
    });

    if (result.canceled || !result.assets?.length) return;

    const uri = result.assets[0].uri;
    if (!uri) return;

    saveParcelaImage(uri); // Guarda la imagen en SQLite
    setImageUri(uri);
  };

  // Guarda un nuevo marcador (INSERT) o actualiza uno existente (UPDATE)
  const guardarMarcador = () => {
    if (!pendingPoint || textoMarcador.trim() === '') return;

    if (editingId !== null) {
      // UPDATE del texto del marcador existente
      updateMarcador(editingId, textoMarcador);
    } else {
      // INSERT de un nuevo marcador con coordenadas y texto
      insertMarcador(
        pendingPoint.x,
        pendingPoint.y,
        textoMarcador
      );
    }

    limpiarEstado();
    cargarMarcadores(); // Refresca la lista después de guardar
  };

  // Cancela la creación o edición del marcador
  const cancelarMarcador = () => {
    limpiarEstado();
  };

  // Limpia los estados relacionados al marcador
  const limpiarEstado = () => {
    setTextoMarcador('');
    setPendingPoint(null);
    setEditingId(null);
  };

  // Muestra confirmación antes de eliminar un marcador (DELETE)
  const confirmarEliminar = (id: number) => {
    Alert.alert(
      "Confirmar eliminación",
      "¿Está seguro que desea eliminar este marcador?",
      [
        { text: "Cancelar", style: "cancel" },
        {
          text: "Eliminar",
          style: "destructive",
          onPress: () => {
            deleteMarcador(id); // DELETE en la base de datos
            cargarMarcadores(); // Actualiza la vista
          }
        }
      ]
    );
  };

  return (
    <View style={{ flex: 1, backgroundColor: colors.background }}>
      <View style={{ padding: spacing.md }}>

        {/* ===== CARD MARCADORES ===== */}
        <AppCard>
          <AppText variant="title">
            Marcadores en la parcela
          </AppText>

          <AppText variant="small">
            Toque la imagen para ubicar un marcador. Toca el marcador para editar y manten presionado para eliminar
          </AppText>

          {/* Formulario que aparece cuando se selecciona un punto */}
          {pendingPoint && (
            <View style={{ marginTop: spacing.md }}>
              <AppInput
                placeholder="Texto del marcador"
                value={textoMarcador}
                onChangeText={setTextoMarcador}
              />

              {/* Botón que cambia entre Guardar o Actualizar */}
              <AppButton
                title={
                  editingId !== null
                    ? "Actualizar marcador"
                    : "Guardar marcador"
                }
                onPress={guardarMarcador}
              />

              {/* Botón para cancelar la acción */}
              <View style={{ marginTop: spacing.sm }}>
                <AppButton
                  title="Cancelar"
                  variant="secondary"
                  onPress={cancelarMarcador}
                />
              </View>
            </View>
          )}
        </AppCard>

        {/* ===== IMAGEN DEL TERRENO ===== */}
        {imageUri && (
          <AppCard>
            <TouchableOpacity
              activeOpacity={1}
              onPress={event => {
                const { locationX, locationY } =
                  event.nativeEvent;

                // Guarda las coordenadas donde el usuario tocó
                setPendingPoint({
                  x: locationX,
                  y: locationY
                });

                setEditingId(null);
                setTextoMarcador('');
              }}
            >
              <Image
                source={{ uri: imageUri }}
                style={{
                  width: '100%',
                  aspectRatio: 1,
                  borderRadius: 12
                }}
                resizeMode="contain"
              />

              {/* Marcador temporal antes de guardar */}
              {pendingPoint && (
                <View
                  style={{
                    position: 'absolute',
                    left: pendingPoint.x,
                    top: pendingPoint.y
                  }}
                >
                  <MarkerBadge text="Nuevo" />
                </View>
              )}

              {/* Marcadores guardados en la base de datos */}
              {marcadores.map(m => (
                <TouchableOpacity
                  key={m.id}
                  style={{
                    position: 'absolute',
                    left: m.x,
                    top: m.y
                  }}
                  onPress={() => {
                    // Carga datos en modo edición
                    setEditingId(m.id);
                    setTextoMarcador(m.texto);
                    setPendingPoint({
                      x: m.x,
                      y: m.y
                    });
                  }}
                  onLongPress={() =>
                    confirmarEliminar(m.id) // Elimina con presión prolongada
                  }
                >
                  <MarkerBadge text={m.texto} />
                </TouchableOpacity>
              ))}
            </TouchableOpacity>
          </AppCard>
        )}

        {/* Botón para elegir imagen del terreno */}
        <AppButton
          title="Seleccionar imagen del terreno"
          onPress={seleccionarImagen}
        />

      </View>
    </View>
  );
}
