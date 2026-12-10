import React from 'react';
import { EnquiryStatus, AppointmentStatus } from '../types';

interface EnquiryStatusBadgeProps {
  status: EnquiryStatus;
}

export const EnquiryStatusBadge: React.FC<EnquiryStatusBadgeProps> = ({ status }) => {
  const styles: Record<EnquiryStatus, string> = {
    NEW: 'bg-blue-500/15 text-blue-700 border-blue-200',
    CONTACTED: 'bg-yellow-500/15 text-yellow-800 border-yellow-200',
    SCHEDULED: 'bg-purple-500/15 text-purple-700 border-purple-200',
    COMPLETED: 'bg-emerald-500/15 text-emerald-700 border-emerald-200',
    CLOSED: 'bg-gray-500/15 text-gray-700 border-gray-200',
  };

  return (
    <span
      className={`px-2.5 py-1 text-xs font-semibold rounded-full border ${
        styles[status] || styles.NEW
      }`}
    >
      {status}
    </span>
  );
};

interface AppointmentStatusBadgeProps {
  status: AppointmentStatus;
}

export const AppointmentStatusBadge: React.FC<AppointmentStatusBadgeProps> = ({ status }) => {
  const styles: Record<AppointmentStatus, string> = {
    PENDING: 'bg-yellow-500/15 text-yellow-800 border-yellow-200',
    CONFIRMED: 'bg-blue-500/15 text-blue-700 border-blue-200',
    COMPLETED: 'bg-emerald-500/15 text-emerald-700 border-emerald-200',
    CANCELLED: 'bg-red-500/15 text-red-700 border-red-200',
  };

  return (
    <span
      className={`px-2.5 py-1 text-xs font-semibold rounded-full border ${
        styles[status] || styles.PENDING
      }`}
    >
      {status}
    </span>
  );
};
