import React, { useEffect, useState } from 'react';
import { Appointment } from '../../types';
import api from '../../services/api';
import { AppointmentStatusBadge } from '../../components/StatusBadges';
import { Calendar, Clock, UserCheck, FileText } from 'lucide-react';

export const ClientAppointments: React.FC = () => {
  const [appointments, setAppointments] = useState<Appointment[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchAppointments = async () => {
      try {
        const res = await api.get('/appointments/my');
        setAppointments(res.data);
      } catch (err) {
        console.error('Failed to fetch appointments:', err);
      } finally {
        setLoading(false);
      }
    };

    fetchAppointments();
  }, []);

  const today = new Date().toISOString().split('T')[0];

  const upcoming = appointments.filter((a) => a.appointment_date >= today);
  const past = appointments.filter((a) => a.appointment_date < today);

  return (
    <div className="space-y-10 animate-fade-in">
      
      {/* Header */}
      <div className="bg-white p-6 rounded-2xl border border-gray-200 shadow-sm">
        <h1 className="text-2xl font-extrabold text-[#1a1a2e]">My Consultation Schedule</h1>
        <p className="text-xs text-gray-500 mt-1">
          View your confirmed sessions and consultation meeting details with Chethan Gowda.
        </p>
      </div>

      {loading ? (
        <div className="py-20 text-center text-xs text-gray-500">Loading appointments...</div>
      ) : appointments.length === 0 ? (
        <div className="bg-white p-12 rounded-2xl border border-gray-200 text-center space-y-3 shadow-sm">
          <Calendar className="w-12 h-12 text-gray-300 mx-auto" />
          <h3 className="text-base font-bold text-gray-800">No Appointments Found</h3>
          <p className="text-xs text-gray-500 max-w-sm mx-auto">
            You currently have no scheduled appointments. Once your consultation enquiry is processed, your scheduled session will appear here.
          </p>
        </div>
      ) : (
        <div className="space-y-10">
          
          {/* Upcoming Section */}
          <div className="space-y-4">
            <h2 className="text-sm font-extrabold uppercase tracking-wider text-[#c9a84c] flex items-center">
              <Calendar className="w-4 h-4 mr-2 text-[#c9a84c]" />
              Upcoming Sessions ({upcoming.length})
            </h2>

            {upcoming.length === 0 ? (
              <p className="text-xs text-gray-500 bg-white p-6 rounded-xl border border-gray-200">
                No upcoming sessions scheduled.
              </p>
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {upcoming.map((a) => (
                  <div
                    key={a.id}
                    className="bg-white rounded-2xl p-6 border border-gray-200 shadow-sm hover:shadow-md transition-all space-y-4"
                  >
                    <div className="flex items-center justify-between border-b border-gray-100 pb-3">
                      <span className="text-xs font-mono font-bold text-gray-600">
                        APT-#{a.id}
                      </span>
                      <AppointmentStatusBadge status={a.status} />
                    </div>

                    <div>
                      <h3 className="font-bold text-[#1a1a2e] text-base">
                        {a.service_name || 'Consultation Session'}
                      </h3>
                      <p className="text-xs text-gray-500 flex items-center mt-1">
                        <UserCheck className="w-3.5 h-3.5 mr-1 text-[#c9a84c]" /> Consultant: Chethan Gowda
                      </p>
                    </div>

                    <div className="bg-gray-50 p-3 rounded-xl flex items-center justify-between text-xs font-semibold text-gray-700">
                      <span>📅 Date: {a.appointment_date}</span>
                      <span>⏰ Time: {a.appointment_time}</span>
                    </div>

                    {a.notes && (
                      <div className="text-xs text-gray-500 border-t border-gray-100 pt-2">
                        <strong>Meeting Notes:</strong> {a.notes}
                      </div>
                    )}
                  </div>
                ))}
              </div>
            )}
          </div>

          {/* Past Section */}
          {past.length > 0 && (
            <div className="space-y-4 pt-6 border-t border-gray-200">
              <h2 className="text-sm font-extrabold uppercase tracking-wider text-gray-500 flex items-center">
                <Clock className="w-4 h-4 mr-2" />
                Past Sessions ({past.length})
              </h2>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {past.map((a) => (
                  <div
                    key={a.id}
                    className="bg-gray-50 rounded-2xl p-6 border border-gray-200 space-y-3 opacity-90"
                  >
                    <div className="flex items-center justify-between border-b border-gray-200 pb-3">
                      <span className="text-xs font-mono font-bold text-gray-500">
                        APT-#{a.id}
                      </span>
                      <AppointmentStatusBadge status={a.status} />
                    </div>

                    <h3 className="font-bold text-gray-800 text-sm">
                      {a.service_name || 'Consultation Session'}
                    </h3>

                    <div className="text-xs text-gray-500">
                      Date: {a.appointment_date} | Time: {a.appointment_time}
                    </div>

                    {a.notes && (
                      <p className="text-xs text-gray-500 italic">Notes: {a.notes}</p>
                    )}
                  </div>
                ))}
              </div>
            </div>
          )}

        </div>
      )}

    </div>
  );
};
