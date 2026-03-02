import React, { useState, useMemo } from 'react';
import { FilterState, AppointmentStatus } from '@/types';
import { mockAppointments } from '@/data/mockAppointments';
import { getAppointmentsForDate, applyFilters } from '@/utils/filterHelpers';
import { addDays } from '@/utils/dateHelpers';
import Header from './Header';
import Sidebar from './Sidebar';
import WeekCalendar from './WeekCalendar';

const Dashboard: React.FC = () => {
  const [selectedDate, setSelectedDate] = useState(new Date(2026, 1, 23)); // Feb 23, 2026 (Monday)
  const [viewMode, setViewMode] = useState<'day' | 'week' | 'month'>('week');
  const [searchQuery, setSearchQuery] = useState('');
  const [filters, setFilters] = useState<FilterState>({
    appointmentTypes: [],
    statuses: []
  });

  // Get appointments for the week
  const getWeekAppointments = useMemo(() => {
    const startOfWeek = new Date(selectedDate);
    const dayOfWeek = startOfWeek.getDay();
    const diff = dayOfWeek === 0 ? -6 : 1 - dayOfWeek;
    startOfWeek.setDate(startOfWeek.getDate() + diff);

    const weekAppointments = [];
    for (let i = 0; i < 7; i++) {
      const day = addDays(startOfWeek, i);
      const dayAppts = getAppointmentsForDate(mockAppointments, day);
      weekAppointments.push(...dayAppts);
    }
    return weekAppointments;
  }, [selectedDate]);

  // Apply filters and search
  const filteredAppointments = useMemo(() => {
    let filtered = viewMode === 'week' ? getWeekAppointments : getAppointmentsForDate(mockAppointments, selectedDate);
    
    // Apply status filters
    filtered = applyFilters(filtered, filters);
    
    // Apply search
    if (searchQuery) {
      filtered = filtered.filter(apt =>
        apt.patientName.toLowerCase().includes(searchQuery.toLowerCase())
      );
    }
    
    return filtered;
  }, [viewMode, getWeekAppointments, selectedDate, filters, searchQuery]);

  // Calculate statistics
  const stats = useMemo(() => {
    const appointmentsByStatus: Record<AppointmentStatus, number> = {
      'standard': 0,
      'checked-in': 0,
      'urgent': 0,
      'no-show': 0
    };
    
    filteredAppointments.forEach(apt => {
      appointmentsByStatus[apt.status]++;
    });
    
    return {
      total: filteredAppointments.length,
      ...appointmentsByStatus
    };
  }, [filteredAppointments]);

  const handlePreviousDay = () => {
    setSelectedDate(prev => addDays(prev, viewMode === 'week' ? -7 : -1));
  };

  const handleNextDay = () => {
    setSelectedDate(prev => addDays(prev, viewMode === 'week' ? 7 : 1));
  };

  const handleToday = () => {
    setSelectedDate(new Date(2026, 1, 23));
  };

  const handleFilterChange = (newFilters: FilterState) => {
    setFilters(newFilters);
  };

  const handleSearch = (query: string) => {
    setSearchQuery(query);
  };

  const handleViewModeChange = (mode: 'day' | 'week' | 'month') => {
    setViewMode(mode);
  };

  return (
    <div className="min-h-screen bg-gray-50 flex flex-col">
      <Header
        selectedDate={selectedDate}
        onPreviousDay={handlePreviousDay}
        onNextDay={handleNextDay}
        onToday={handleToday}
        totalAppointments={stats.total}
        appointmentsByStatus={{
          'standard': stats.standard,
          'checked-in': stats['checked-in'],
          'urgent': stats.urgent,
          'no-show': stats['no-show']
        }}
        viewMode={viewMode}
        onViewModeChange={handleViewModeChange}
      />
      
      <Sidebar
        filters={filters}
        onFilterChange={handleFilterChange}
        onSearch={handleSearch}
      />
      
      <div className="flex-1 overflow-hidden">
        {viewMode === 'week' && (
          <WeekCalendar
            appointments={filteredAppointments}
            selectedDate={selectedDate}
            startHour={8}
            endHour={20}
          />
        )}
      </div>
    </div>
  );
};

export default Dashboard;
