import React, { useState } from 'react';
import { SidebarProps, AppointmentStatus } from '@/types';

const Sidebar: React.FC<SidebarProps> = ({ filters, onFilterChange, onSearch }) => {
  const [searchQuery, setSearchQuery] = useState('');
  const appointmentStatuses: AppointmentStatus[] = ['standard', 'checked-in', 'urgent', 'no-show'];

  const handleSearchChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const query = e.target.value;
    setSearchQuery(query);
    onSearch(query);
  };

  const handleStatusFilterChange = (status: string) => {
    const currentStatuses = filters.statuses;
    const newStatuses = currentStatuses.includes(status as AppointmentStatus)
      ? currentStatuses.filter(s => s !== status)
      : [...currentStatuses, status as AppointmentStatus];
    
    onFilterChange({
      ...filters,
      statuses: newStatuses
    });
  };

  const getStatusLabel = (status: string) => {
    switch (status) {
      case 'standard': return 'Standard';
      case 'checked-in': return 'Checked In';
      case 'urgent': return 'Urgent';
      case 'no-show': return 'No Show';
      default: return status;
    }
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'standard': return 'bg-indigo-100 border-indigo-300';
      case 'checked-in': return 'bg-green-100 border-green-300';
      case 'urgent': return 'bg-orange-100 border-orange-300';
      case 'no-show': return 'bg-red-100 border-red-300';
      default: return 'bg-gray-100 border-gray-300';
    }
  };

  return (
    <div className="bg-white border-b border-gray-200 px-6 py-4">
      <div className="max-w-7xl mx-auto flex items-center gap-4">
        {/* Search Input */}
        <div className="flex-1 max-w-md">
          <div className="relative">
            <svg
              className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-400"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"
              />
            </svg>
            <input
              type="text"
              placeholder="Search patients by name..."
              value={searchQuery}
              onChange={handleSearchChange}
              className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            />
          </div>
        </div>

        {/* Status Filter Dropdown */}
        <div className="flex items-center gap-2">
          <span className="text-sm font-medium text-gray-700">Filter by Status:</span>
          <select
            className="px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 bg-white"
            onChange={(e) => {
              if (e.target.value === 'all') {
                onFilterChange({ ...filters, statuses: [] });
              } else {
                onFilterChange({ ...filters, statuses: [e.target.value as AppointmentStatus] });
              }
            }}
            value={filters.statuses.length === 0 ? 'all' : filters.statuses[0]}
          >
            <option value="all">All Appointments</option>
            {appointmentStatuses.map(status => (
              <option key={status} value={status}>
                {getStatusLabel(status)}
              </option>
            ))}
          </select>
        </div>
      </div>

      {/* Status Legend */}
      <div className="max-w-7xl mx-auto mt-4">
        <div className="flex items-center gap-2 text-sm">
          <span className="font-medium text-gray-700">Status Legend:</span>
          <div className="flex items-center gap-4">
            <div className="flex items-center gap-1.5">
              <div className="w-4 h-4 rounded border-2 bg-indigo-100 border-indigo-300"></div>
              <span className="text-gray-600">Standard</span>
            </div>
            <div className="flex items-center gap-1.5">
              <div className="w-4 h-4 rounded border-2 bg-green-100 border-green-300"></div>
              <span className="text-gray-600">Checked In</span>
            </div>
            <div className="flex items-center gap-1.5">
              <div className="w-4 h-4 rounded border-2 bg-orange-100 border-orange-300"></div>
              <span className="text-gray-600">Urgent</span>
            </div>
            <div className="flex items-center gap-1.5">
              <div className="w-4 h-4 rounded border-2 bg-red-100 border-red-300"></div>
              <span className="text-gray-600">No Show</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Sidebar;
