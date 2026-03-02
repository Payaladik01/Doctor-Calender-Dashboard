import React from 'react';
import { Appointment } from '@/types';
import AppointmentCard from './AppointmentCard';
import { addDays, isSameDay } from '@/utils/dateHelpers';

interface WeekCalendarProps {
  appointments: Appointment[];
  selectedDate: Date;
  startHour: number;
  endHour: number;
}

const WeekCalendar: React.FC<WeekCalendarProps> = ({
  appointments,
  selectedDate,
  startHour = 8,
  endHour = 20
}) => {
  // Get the week starting from Monday
  const getWeekDays = () => {
    const days = [];
    const startOfWeek = new Date(selectedDate);
    const dayOfWeek = startOfWeek.getDay();
    const diff = dayOfWeek === 0 ? -6 : 1 - dayOfWeek; // Adjust to Monday
    startOfWeek.setDate(startOfWeek.getDate() + diff);

    for (let i = 0; i < 5; i++) { // Monday to Friday
      days.push(addDays(startOfWeek, i));
    }
    return days;
  };

  const weekDays = getWeekDays();

  const formatDayHeader = (date: Date) => {
    const dayName = date.toLocaleDateString('en-US', { weekday: 'long' });
    const dayDate = date.toLocaleDateString('en-US', { month: 'short', day: 'numeric' });
    return { dayName, dayDate };
  };

  const getAppointmentsForDay = (date: Date) => {
    return appointments.filter(apt => isSameDay(apt.startTime, date));
  };

  const getAppointmentsForTimeSlot = (date: Date, hour: number) => {
    return appointments.filter(apt => {
      return isSameDay(apt.startTime, date) && apt.startTime.getHours() === hour;
    });
  };

  const formatTime = (hour: number) => {
    const period = hour >= 12 ? 'PM' : 'AM';
    const displayHour = hour > 12 ? hour - 12 : hour === 0 ? 12 : hour;
    return `${displayHour}:00 ${period}`;
  };

  return (
    <div className="flex-1 bg-white overflow-auto">
      <div className="min-w-[1000px]">
        {/* Week Header */}
        <div className="grid grid-cols-[80px_repeat(5,1fr)] border-b border-gray-200 bg-gray-50 sticky top-0 z-10">
          <div className="p-3"></div>
          {weekDays.map((day, index) => {
            const { dayName, dayDate } = formatDayHeader(day);
            const isToday = isSameDay(day, new Date());
            return (
              <div
                key={index}
                className={`p-3 text-center border-l border-gray-200 ${
                  isToday ? 'bg-blue-50' : ''
                }`}
              >
                <div className={`font-semibold ${isToday ? 'text-blue-600' : 'text-gray-900'}`}>
                  {dayName}
                </div>
                <div className={`text-sm ${isToday ? 'text-blue-600' : 'text-gray-500'}`}>
                  {dayDate}
                </div>
              </div>
            );
          })}
        </div>

        {/* Time Slots */}
        <div className="grid grid-cols-[80px_repeat(5,1fr)]">
          {Array.from({ length: endHour - startHour }, (_, i) => {
            const hour = startHour + i;
            return (
              <React.Fragment key={hour}>
                {/* Time Label */}
                <div className="p-3 text-right text-sm text-gray-500 font-medium border-b border-gray-100">
                  {formatTime(hour)}
                </div>

                {/* Day Columns */}
                {weekDays.map((day, dayIndex) => {
                  const slotAppointments = getAppointmentsForTimeSlot(day, hour);
                  return (
                    <div
                      key={dayIndex}
                      className="p-2 border-l border-b border-gray-100 min-h-[80px] hover:bg-gray-50 transition-colors"
                    >
                      {slotAppointments.length > 0 ? (
                        <div className="space-y-2">
                          {slotAppointments.map(appointment => (
                            <AppointmentCard
                              key={appointment.id}
                              appointment={appointment}
                              onClick={() => console.log('Clicked:', appointment.patientName)}
                            />
                          ))}
                        </div>
                      ) : null}
                    </div>
                  );
                })}
              </React.Fragment>
            );
          })}
        </div>
      </div>
    </div>
  );
};

export default WeekCalendar;
