export type AppointmentStatus = 'standard' | 'checked-in' | 'urgent' | 'no-show';
export type AppointmentType = 'consultation' | 'follow-up' | 'check-up' | 'emergency';

export interface Appointment {
  id: string;
  patientName: string;
  patientAge?: number;
  patientImage?: string;
  appointmentType: AppointmentType;
  status: AppointmentStatus;
  startTime: Date;
  endTime: Date;
  notes?: string;
}

export interface FilterState {
  appointmentTypes: AppointmentType[];
  statuses: AppointmentStatus[];
}

export interface DashboardState {
  selectedDate: Date;
  appointments: Appointment[];
  filters: FilterState;
  viewMode: 'day' | 'week' | 'month';
}

export interface HeaderProps {
  selectedDate: Date;
  onPreviousDay: () => void;
  onNextDay: () => void;
  onToday: () => void;
  totalAppointments: number;
  appointmentsByStatus: Record<AppointmentStatus, number>;
  viewMode: 'day' | 'week' | 'month';
  onViewModeChange: (mode: 'day' | 'week' | 'month') => void;
}

export interface SidebarProps {
  filters: FilterState;
  onFilterChange: (filters: FilterState) => void;
  onSearch: (query: string) => void;
}

export interface CalendarProps {
  appointments: Appointment[];
  selectedDate: Date;
  startHour: number;
  endHour: number;
  viewMode: 'day' | 'week' | 'month';
}

export interface AppointmentCardProps {
  appointment: Appointment;
  onClick?: () => void;
}

export interface FilterControlsProps {
  label: string;
  options: string[];
  selectedOptions: string[];
  onChange: (selected: string[]) => void;
}