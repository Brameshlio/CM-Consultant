import React from 'react';
import { EnquiryStatus, AppointmentStatus } from '../types';

export const EnquiryStatusBadge: React.FC<{ status: EnquiryStatus }> = ({ status }) => {
  const styles: Record<EnquiryStatus, string> = {
    NEW: 'bg-blue-50 text-blue-700 border-blue-200',
    CONTACTED: 'bg-yellow-50 text-yellow-800 border-yellow-200',
    SCHEDULED: 'bg-purple-50 text-purple-700 border-purple-200',
    COMPLETED: 'bg-emerald-50 text-emerald-700 border-emerald-200',
    CLOSED: 'bg-gray-100 text-gray-700 border-gray-200',
  };

  return (
    <span className={`px-3 py-1 text-xs font-bold rounded-full border ${styles[status] || styles.NEW}`}>
      {status}
    </span>
  );
};

export const AppointmentStatusBadge: React.FC<{ status: AppointmentStatus }> = ({ status }) => {
  const styles: Record<AppointmentStatus, string> = {
    PENDING: 'bg-yellow-50 text-yellow-800 border-yellow-200',
    CONFIRMED: 'bg-blue-50 text-blue-700 border-blue-200',
    COMPLETED: 'bg-emerald-50 text-emerald-700 border-emerald-200',
    CANCELLED: 'bg-red-50 text-red-700 border-red-200',
  };

  return (
    <span className={`px-3 py-1 text-xs font-bold rounded-full border ${styles[status] || styles.PENDING}`}>
      {status}
    </span>
  );
};
