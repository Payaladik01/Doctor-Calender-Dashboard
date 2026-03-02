import { Appointment } from '@/types';

export const mockAppointments: Appointment[] = [
  // Monday Feb 23
  {
    id: '1',
    patientName: 'Sarah Chen',
    patientAge: 32,
    appointmentType: 'consultation',
    status: 'checked-in',
    startTime: new Date(2026, 1, 23, 9, 0),
    endTime: new Date(2026, 1, 23, 9, 30),
  },
  {
    id: '2',
    patientName: 'Michael Roberts',
    patientAge: 45,
    appointmentType: 'follow-up',
    status: 'standard',
    startTime: new Date(2026, 1, 23, 10, 0),
    endTime: new Date(2026, 1, 23, 10, 45),
  },
  
  // Tuesday Feb 24
  {
    id: '3',
    patientName: 'David Martinez',
    patientAge: 28,
    appointmentType: 'check-up',
    status: 'standard',
    startTime: new Date(2026, 1, 24, 9, 0),
    endTime: new Date(2026, 1, 24, 9, 30),
  },
  {
    id: '4',
    patientName: 'Margaret Wilson',
    patientAge: 67,
    appointmentType: 'consultation',
    status: 'checked-in',
    startTime: new Date(2026, 1, 24, 10, 0),
    endTime: new Date(2026, 1, 24, 10, 30),
  },
  
  // Wednesday Feb 25
  {
    id: '5',
    patientName: 'Robert Kim',
    patientAge: 41,
    appointmentType: 'follow-up',
    status: 'checked-in',
    startTime: new Date(2026, 1, 25, 8, 0),
    endTime: new Date(2026, 1, 25, 8, 45),
  },
  
  // Thursday Feb 26
  {
    id: '6',
    patientName: 'William Garcia',
    patientAge: 35,
    appointmentType: 'check-up',
    status: 'checked-in',
    startTime: new Date(2026, 1, 26, 9, 0),
    endTime: new Date(2026, 1, 26, 9, 30),
  },
  
  // Friday Feb 27
  {
    id: '7',
    patientName: 'Susan White',
    patientAge: 52,
    appointmentType: 'consultation',
    status: 'checked-in',
    startTime: new Date(2026, 1, 27, 10, 0),
    endTime: new Date(2026, 1, 27, 10, 45),
  },
  
  // Additional appointments for variety
  {
    id: '8',
    patientName: 'Emily Davis',
    patientAge: 29,
    appointmentType: 'emergency',
    status: 'urgent',
    startTime: new Date(2026, 1, 23, 14, 0),
    endTime: new Date(2026, 1, 23, 14, 30),
  },
  {
    id: '9',
    patientName: 'James Wilson',
    patientAge: 38,
    appointmentType: 'follow-up',
    status: 'no-show',
    startTime: new Date(2026, 1, 24, 15, 0),
    endTime: new Date(2026, 1, 24, 15, 30),
  },
  {
    id: '10',
    patientName: 'Lisa Anderson',
    patientAge: 44,
    appointmentType: 'check-up',
    status: 'standard',
    startTime: new Date(2026, 1, 25, 11, 0),
    endTime: new Date(2026, 1, 25, 11, 30),
  },
  {
    id: '11',
    patientName: 'Thomas Garcia',
    patientAge: 56,
    appointmentType: 'consultation',
    status: 'checked-in',
    startTime: new Date(2026, 1, 26, 14, 0),
    endTime: new Date(2026, 1, 26, 14, 45),
  },
  {
    id: '12',
    patientName: 'Maria Rodriguez',
    patientAge: 33,
    appointmentType: 'follow-up',
    status: 'standard',
    startTime: new Date(2026, 1, 27, 13, 0),
    endTime: new Date(2026, 1, 27, 13, 30),
  },
];