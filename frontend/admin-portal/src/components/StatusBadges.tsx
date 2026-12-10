import React from 'react';
import { EnquiryStatus, AppointmentStatus } from '../types';

export const EnquiryStatusBadge: React.FC<{ status: EnquiryStatus }> = ({ status }) => {
  const styles: Record<string, string> = {
    NEW: 'bg-blue-50 text-blue-700 border-blue-200',
    CONTACTED: 'bg-indigo-50 text-indigo-700 border-indigo-200',
    IN_PROGRESS: 'bg-yellow-50 text-yellow-800 border-yellow-200',
    SCHEDULED: 'bg-purple-50 text-purple-700 border-purple-200',
    COMPLETED: 'bg-emerald-50 text-emerald-700 border-emerald-200',
    CONVERTED: 'bg-emerald-50 text-emerald-800 border-emerald-300 font-extrabold',
    CLOSED: 'bg-gray-100 text-gray-700 border-gray-200',
  };

  return (
    <span className={`px-2.5 py-0.5 text-[11px] font-bold rounded-full border ${styles[status] || 'bg-gray-100 text-gray-700 border-gray-200'}`}>
      {status}
    </span>
  );
};

export const AppointmentStatusBadge: React.FC<{ status: AppointmentStatus }> = ({ status }) => {
  const styles: Record<string, string> = {
    PENDING: 'bg-yellow-50 text-yellow-800 border-yellow-200',
    CONFIRMED: 'bg-blue-50 text-blue-700 border-blue-200',
    COMPLETED: 'bg-emerald-50 text-emerald-700 border-emerald-200',
    CANCELLED: 'bg-red-50 text-red-700 border-red-200',
  };

  return (
    <span className={`px-2.5 py-0.5 text-[11px] font-bold rounded-full border ${styles[status] || 'bg-gray-100 text-gray-700 border-gray-200'}`}>
      {status}
    </span>
  );
};
