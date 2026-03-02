import React from 'react';
import { HeaderProps } from '@/types';

const Header: React.FC<HeaderProps> = ({
  selectedDate,
  onPreviousDay,
  onNextDay,
  onToday,
  viewMode,
  onViewModeChange
}) => {
  const formatDate = (date: Date) => {
    return date.toLocaleDateString('en-US', { month: 'long', day: 'numeric', year: 'numeric' });
  };

  return (
    <header className="bg-slate-800 text-white shadow-lg">
      <div className="px-6 py-4">
        {/* Top Row - Title and Share Button */}
        <div className="flex items-center justify-between mb-4">
          <div className="flex items-center gap-3">
            <svg className="w-8 h-8 text-blue-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
            </svg>
            <h1 className="text-xl font-semibold">Doctor's Appointment Calendar</h1>
          </div>
          
          <button className="px-4 py-2 bg-blue-600 hover:bg-blue-700 rounded-lg text-sm font-medium transition-colors">
            Share
          </button>
        </div>

        {/* Interactive Features Banner */}
        <div className="bg-slate-700/50 rounded-lg p-3 mb-4 flex items-start gap-2">
          <svg className="w-5 h-5 text-blue-400 flex-shrink-0 mt-0.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
          </svg>
          <div className="flex-1">
            <h3 className="font-semibold text-sm mb-1">Interactive Calendar Features</h3>
            <div className="text-xs text-gray-300 space-y-1">
              <div className="flex items-center gap-2">
                <span className="text-blue-400">📋</span>
                <span><strong>Click</strong> appointments to view/edit details</span>
              </div>
              <div className="flex items-center gap-2">
                <span className="text-blue-400">🔍</span>
                <span><strong>Search & filter</strong> patients by name or status</span>
              </div>
            </div>
          </div>
          <button className="text-gray-400 hover:text-white text-sm">
            Dismiss
          </button>
        </div>

        {/* Navigation and View Controls */}
        <div className="flex items-center justify-between">
          {/* Date Navigation */}
          <div className="flex items-center gap-3">
            <button
              onClick={onPreviousDay}
              className="p-2 hover:bg-slate-700 rounded-lg transition-colors"
              aria-label="Previous"
            >
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
              </svg>
            </button>

            <div className="text-center min-w-[200px]">
              <h2 className="text-lg font-semibold">{formatDate(selectedDate)}</h2>
            </div>

            <button
              onClick={onNextDay}
              className="p-2 hover:bg-slate-700 rounded-lg transition-colors"
              aria-label="Next"
            >
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
              </svg>
            </button>
          </div>

          {/* View Mode Buttons */}
          <div className="flex items-center gap-2 bg-slate-700 rounded-lg p-1">
            <button
              onClick={() => onViewModeChange('day')}
              className={`px-4 py-1.5 rounded-md text-sm font-medium transition-colors ${
                viewMode === 'day'
                  ? 'bg-slate-600 text-white'
                  : 'text-gray-300 hover:text-white'
              }`}
            >
              Day
            </button>
            <button
              onClick={() => onViewModeChange('week')}
              className={`px-4 py-1.5 rounded-md text-sm font-medium transition-colors ${
                viewMode === 'week'
                  ? 'bg-blue-600 text-white'
                  : 'text-gray-300 hover:text-white'
              }`}
            >
              Week
            </button>
            <button
              onClick={() => onViewModeChange('month')}
              className={`px-4 py-1.5 rounded-md text-sm font-medium transition-colors ${
                viewMode === 'month'
                  ? 'bg-slate-600 text-white'
                  : 'text-gray-300 hover:text-white'
              }`}
            >
              Month
            </button>
          </div>
        </div>
      </div>
    </header>
  );
};

export default Header;
