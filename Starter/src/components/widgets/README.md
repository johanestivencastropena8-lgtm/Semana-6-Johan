# 🧩 Widgets del Dashboard: ZenFlow Studio (Barbería)

Esta carpeta contiene los componentes inteligentes (Widgets) que forman el núcleo visual de la aplicación. Cada widget está diseñado siguiendo el principio de **Responsabilidad Única**, manejando sus propios estados de carga y consumiendo lógica de negocio a través de Custom Hooks.

## 📋 Requisitos Implementados

Según la rúbrica de evaluación, cada widget cumple con:
1. **Dominio Específico**: Enfocado en la gestión de una barbería profesional.
2. **Consumo de Hooks**: Integración obligatoria con `useFetch`, `useFilter` o `useLocalStorage`.
3. **Estados de UI**: Manejo explícito de `Loading` (Carga) y `Error` mediante componentes UI.
4. **Diseño Adaptativo**: Grid dinámico que responde al ancho de la pantalla.

---

## ✂️ Widgets del Dominio

### 1. AppointmentsWidget (Citas del Día)
* **Funcionalidad**: Lista las próximas citas programadas para el barbero activo.
* **Hook Principal**: `useFetch<Appointment[]>` para obtener los datos en tiempo real.
* **Estado**: Muestra una alerta si no hay citas pendientes para el bloque horario actual.

### 2. InventoryWidget (Control de Stock)
* **Funcionalidad**: Monitoriza productos esenciales (ceras, navajas, aceites).
* **Hook Principal**: `useFilter` para detectar automáticamente productos con stock menor a 5 unidades.
* **UI**: Aplica estilos de advertencia (color rojo/naranja) según la gravedad del bajo stock.

### 3. RevenueWidget (Métricas de Ingresos)
* **Funcionalidad**: Calcula el total de ingresos generados por servicios de corte y barba.
* **Hook Principal**: `useLocalStorage` para comparar el ingreso actual con la meta diaria del negocio.
* **Visualización**: Muestra el progreso porcentual respecto al objetivo del día.

---

## 🛠️ Estructura de un Widget Estándar

Todos los widgets siguen este patrón de implementación:

```tsx
import { useFetch } from '../../hooks';
import { Card, Spinner, ErrorMessage } from '../ui';

export const BarberWidget = () => {
  const { data, loading, error } = useFetch('/api/dominio');

  if (loading) return <Spinner />;
  if (error) return <ErrorMessage message="Error de conexión" />;

  return (
    <Card title="Título del Widget">
      {/* Lógica de renderizado del dominio */}
    </Card>
  );
};