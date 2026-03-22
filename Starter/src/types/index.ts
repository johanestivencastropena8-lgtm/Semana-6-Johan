/**
 * ZenFlow Studio 5.0 - Definiciones de Tipos (Centro de Yoga)
 * Este archivo centraliza las interfaces para el Dashboard de Yoga.
 */

// 1. Tipos para las Clases de Yoga
export interface YogaClass {
  id: string;
  name: string;          // Ej: "Vinyasa Flow", "Hatha Principiantes"
  instructor: string;
  time: string;          // Ej: "08:00 AM"
  capacity: number;      // Cupos totales
  registered: number;    // Alumnos inscritos
  status: 'scheduled' | 'ongoing' | 'completed' | 'cancelled';
}

// 2. Tipos para los Miembros/Alumnos
export interface Member {
  id: string;
  name: string;
  membershipType: 'monthly' | 'annual' | 'trial';
  lastAttendance: string;
  status: 'active' | 'inactive' | 'expired';
}

// 3. Tipos para Métricas del Dashboard
export interface YogaStats {
  activeMembers: number;
  dailyAttendance: number;
  revenueThisMonth: number;
  occupancyRate: number; // Porcentaje de ocupación de salas
}

// 4. Tipos para la Configuración del Usuario (Context)
export type ThemeMode = 'light' | 'dark';
export type Density = 'compact' | 'normal' | 'spacious';

export interface UserPreferences {
  theme: ThemeMode;
  density: Density;
  sidebarCollapsed: boolean;
}

// 5. Tipos Genéricos para Respuestas de API (Hooks)
export interface ApiResponse<T> {
  data: T | null;
  loading: boolean;
  error: string | null;
}