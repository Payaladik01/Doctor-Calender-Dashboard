import React from 'react';
import { AppointmentCardProps } from '@/types';
import { formatTime } from '@/utils/dateHelpers';

const AppointmentCard: React.FC<AppointmentCardProps> = ({ appointment, onClick }) => {
  const getStatusStyles = () => {
    switch (appointment.status) {
      case 'standard':
        return 'bg-indigo-50 border-indigo-200';
      case 'checked-in':
        return 'bg-green-50 border-green-200';
      case 'urgent':
        return 'bg-orange-50 border-orange-200';
      case 'no-show':
        return 'bg-red-50 border-red-200';
      default:
        return 'bg-gray-50 border-gray-200';
    }
  };

  const getStatusText = () => {
    switch (appointment.status) {
      case 'standard':
        return 'Scheduled';
      case 'checked-in':
        return 'Checked In';
      case 'urgent':
        return 'Urgent';
      case 'no-show':
        return 'No Show';
      default:
        return appointment.status;
    }
  };

  const getStatusTextColor = () => {
    switch (appointment.status) {
      case 'standard':
        return 'text-indigo-700';
      case 'checked-in':
        return 'text-green-700';
      case 'urgent':
        return 'text-orange-700';
      case 'no-show':
        return 'text-red-700';
      default:
        return 'text-gray-700';
    }
  };

  const getDuration = () => {
    const minutes = Math.round((appointment.endTime.getTime() - appointment.startTime.getTime()) / 60000);
    return `${minutes} min`;
  };

  // Generate initials for avatar
  const getInitials = (name: string) => {
    return name
      .split(' ')
      .map(n => n[0])
      .join('')
      .toUpperCase()
      .slice(0, 2);
  };

  return (
    <div
      className={`appointment-card ${getStatusStyles()} border-2 rounded-lg p-3 cursor-pointer`}
      onClick={onClick}
      role="button"
      tabIndex={0}
      aria-label={`Appointment with ${appointment.patientName}`}
    >
      <div className="flex items-start gap-3">
        {/* Drag Handle */}
        <div className="flex flex-col gap-0.5 mt-1 cursor-move">
          <div className="w-1 h-1 bg-gray-400 rounded-full"></div>
          <div className="w-1 h-1 bg-gray-400 rounded-full"></div>
          <div className="w-1 h-1 bg-gray-400 rounded-full"></div>
          <div className="w-1 h-1 bg-gray-400 rounded-full"></div>
        </div>

        {/* Avatar */}
        <div className="flex-shrink-0">
          <div className="w-10 h-10 rounded-full bg-gradient-to-br from-blue-400 to-purple-500 flex items-center justify-center text-white font-semibold text-sm">
            {getInitials(appointment.patientName)}
          </div>
        </div>

        {/* Content */}
        <div className="flex-1 min-w-0">
          <h3 className="font-semibold text-gray-900 text-sm truncate">
            {appointment.patientName}
          </h3>
          <p className={`text-xs ${getStatusTextColor()} font-medium mt-0.5`}>
            {getStatusText()}
          </p>
          <p className="text-xs text-gray-600 mt-1">
            {formatTime(appointment.startTime)} · {getDuration()}
          </p>
        </div>
      </div>
    </div>
  );
};

export default AppointmentCard;
