import { Appointment, AppointmentType, AppointmentStatus, FilterState } from '@/types';
import { isSameDay } from './dateHelpers';

export function filterByType(
  appointments: Appointment[],
  types: AppointmentType[]
): Appointment[] {
  if (types.length === 0) return appointments;
  return appointments.filter(apt => types.includes(apt.appointmentType));
}

export function filterByStatus(
  appointments: Appointment[],
  statuses: AppointmentStatus[]
): Appointment[] {
  if (statuses.length === 0) return appointments;
  return appointments.filter(apt => statuses.includes(apt.status));
}

export function applyFilters(
  appointments: Appointment[],
  filters: FilterState
): Appointment[] {
  let filtered = appointments;
  
  if (filters.appointmentTypes.length > 0) {
    filtered = filterByType(filtered, filters.appointmentTypes);
  }
  
  if (filters.statuses.length > 0) {
    filtered = filterByStatus(filtered, filters.statuses);
  }
  
  return filtered;
}

export function getAppointmentsForDate(
  appointments: Appointment[],
  date: Date
): Appointment[] {
  return appointments.filter(apt => isSameDay(apt.startTime, date));
}

export function calculateAppointmentStats(appointments: Appointment[]) {
  const stats = {
    total: appointments.length,
    standard: 0,
    'checked-in': 0,
    urgent: 0,
    'no-show': 0,
    totalHours: 0
  };
  
  appointments.forEach(apt => {
    stats[apt.status]++;
    const duration = (apt.endTime.getTime() - apt.startTime.getTime()) / (1000 * 60 * 60);
    stats.totalHours += duration;
  });
  
  return stats;
}