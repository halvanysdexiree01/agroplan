import { useEffect, useState } from 'react';
import { Alert, ScrollView } from 'react-native';

import {
  createFinanzasTable,
  deleteFinanza,
  getFinanzas,
  insertFinanza,
  updateFinanza
} from '../../database/finanzas.db.ts';

import { AppButton } from '@/components/AppButton';
import { AppCard } from '@/components/AppCard';
import { AppInput } from '@/components/AppInput';
import { AppText } from '@/components/AppText';

import { colors } from '@/theme/colors';
import { spacing } from '@/theme/spacing';

export default function FinanzasScreen() {

  // Estado para el concepto del movimiento
  const [concepto, setConcepto] = useState('');

  // Estado para el monto ingresado
  const [monto, setMonto] = useState('');

  // Estado para definir si es ingreso o gasto
  const [tipo, setTipo] = useState<'ingreso' | 'gasto'>('ingreso');

  // Guarda todos los movimientos financieros obtenidos desde SQLite
  const [finanzas, setFinanzas] = useState<any[]>([]);

  // Guarda el id del movimiento que se está editando
  const [editandoId, setEditandoId] = useState<number | null>(null);

  // Se ejecuta cuando la pantalla se monta por primera vez
  useEffect(() => {
    createFinanzasTable(); // Crea la tabla en la base de datos si no existe
    cargarFinanzas(); // Hace un SELECT para traer todos los registros
  }, []);

  // Obtiene todos los movimientos registrados (SELECT)
  const cargarFinanzas = () => {
    getFinanzas(data => {
      setFinanzas(data);
    });
  };

  // Limpia los campos del formulario y sale del modo edición
  const resetFormulario = () => {
    setConcepto('');
    setMonto('');
    setTipo('ingreso');
    setEditandoId(null);
  };

  // Función principal que decide si hace INSERT o UPDATE
  const guardarFinanza = () => {

    // Si existe editandoId significa que estamos actualizando (UPDATE)
    if (editandoId) {
      updateFinanza(
        editandoId,
        concepto,
        Number(monto), // Convierte el texto a número antes de guardarlo
        tipo,
        () => {
          resetFormulario();
          cargarFinanzas(); // Refresca la lista después de actualizar
        }
      );
    } else {
      // Si no está editando, se hace un INSERT (nuevo registro)
      insertFinanza(
        concepto,
        Number(monto),
        tipo,
        () => {
          resetFormulario();
          cargarFinanzas(); // Refresca la lista después de insertar
        }
      );
    }
  };

  // Carga los datos del movimiento seleccionado en el formulario para editar
  const iniciarEdicion = (item: any) => {
    setConcepto(item.concepto);
    setMonto(String(item.monto));
    setTipo(item.tipo);
    setEditandoId(item.id);
  };

  // Muestra una alerta antes de eliminar (DELETE)
  const confirmarEliminacion = (id: number) => {
    Alert.alert(
      'Confirmar eliminación',
      '¿Está seguro que desea eliminar este registro?',
      [
        { text: 'Cancelar', style: 'cancel' },
        {
          text: 'Eliminar',
          style: 'destructive',
          onPress: () => {
            // Ejecuta DELETE en la base de datos y luego actualiza la lista
            deleteFinanza(id, cargarFinanzas);
          }
        }
      ]
    );
  };

  return (
    <ScrollView
      style={{ flex: 1, backgroundColor: colors.background }}
      contentContainerStyle={{ padding: spacing.md }}
    >
      <AppText variant="title">
        Control Financiero
      </AppText>

      {/* Tarjeta que contiene el formulario para registrar o editar */}
      <AppCard>
        <AppText variant="subtitle">
          {editandoId ? 'Editar movimiento' : 'Registrar movimiento'}
        </AppText>

        <AppInput
          placeholder="Concepto"
          value={concepto}
          onChangeText={setConcepto}
        />

        <AppInput
          placeholder="Monto"
          value={monto}
          onChangeText={setMonto}
          keyboardType="numeric"
        />

        {/* Botón que cambia entre ingreso y gasto */}
        <AppButton
          title={`Seleccione su tipo: ${tipo}`}
          variant="secondary"
          onPress={() =>
            setTipo(tipo === 'ingreso' ? 'gasto' : 'ingreso')
          }
        />

        {/* Botón que ejecuta INSERT o UPDATE según el caso */}
        <AppButton
          title={editandoId ? 'Actualizar movimiento' : 'Agregar movimiento'}
          onPress={guardarFinanza}
        />
      </AppCard>

      <AppText
        variant="subtitle"
        style={{ marginVertical: spacing.md }}
      >
        Movimientos registrados
      </AppText>

      {/* Mensaje cuando no existen registros */}
      {finanzas.length === 0 && (
        <AppText>
          No hay movimientos registrados.
        </AppText>
      )}

      {/* Lista dinámica de movimientos financieros */}
      {finanzas.map(item => (
        <AppCard key={item.id}>
          <AppText>
            <AppText variant="subtitle">Concepto:</AppText>{' '}
            {item.concepto}
          </AppText>

          <AppText>
            <AppText variant="subtitle">Monto:</AppText>{' '}
            {item.monto}
          </AppText>

          <AppText>
            <AppText variant="subtitle">Tipo:</AppText>{' '}
            {item.tipo}
          </AppText>

          {/* Botón para cargar los datos en modo edición */}
          <AppButton
            title="Editar"
            onPress={() => iniciarEdicion(item)}
          />

          {/* Botón para eliminar el registro (DELETE con confirmación) */}
          <AppButton
            title="Eliminar"
            variant="danger"
            onPress={() => confirmarEliminacion(item.id)}
          />
        </AppCard>
      ))}
    </ScrollView>
  );
}
