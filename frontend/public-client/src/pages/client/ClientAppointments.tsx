import React, { useEffect, useState } from 'react';
import { Appointment } from '../../types';
import api from '../../services/api';
import { AppointmentStatusBadge } from '../../components/StatusBadges';
import { Calendar, UserCheck } from 'lucide-react';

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

  return (
    <div className="space-y-8 animate-fade-in">
      <div className="bg-white p-6 rounded-[20px] border border-[#E7E5E7]">
        <h1 className="text-2xl font-extrabold text-[#171717]">My Scheduled Appointments</h1>
        <p className="text-xs text-[#5F5F6B] mt-1">Confirmed consultation sessions with Chethan Gowda.</p>
      </div>

      {loading ? (
        <div className="py-20 text-center text-xs text-[#5F5F6B]">Loading appointments...</div>
      ) : appointments.length === 0 ? (
        <div className="bg-white p-12 rounded-[20px] border border-[#E7E5E7] text-center space-y-3">
          <Calendar className="w-12 h-12 text-gray-300 mx-auto" />
          <h3 className="text-base font-bold text-[#171717]">No Appointments Scheduled</h3>
          <p className="text-xs text-[#5F5F6B]">Once an enquiry is confirmed, your appointment will appear here.</p>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {appointments.map((a) => (
            <div key={a.id} className="bg-white rounded-[20px] p-6 border border-[#E7E5E7] space-y-4 shadow-xs">
              <div className="flex justify-between items-center border-b border-[#E7E5E7] pb-3">
                <span className="text-xs font-mono font-bold text-gray-500">APT-#{a.id}</span>
                <AppointmentStatusBadge status={a.status} />
              </div>
              <div>
                <h3 className="font-bold text-[#171717] text-base">{a.service_name}</h3>
                <p className="text-xs text-[#5F5F6B] flex items-center mt-1">
                  <UserCheck className="w-3.5 h-3.5 mr-1 text-[#6C4FF7]" /> Consultant: Chethan Gowda
                </p>
              </div>
              <div className="bg-[#F7F5FF] p-3 rounded-xl flex justify-between text-xs font-semibold text-[#171717]">
                <span>📅 Date: {a.appointment_date}</span>
                <span>⏰ Time: {a.appointment_time}</span>
              </div>
              {a.notes && <p className="text-xs text-[#5F5F6B] italic">Notes: {a.notes}</p>}
            </div>
          ))}
        </div>
      )}
    </div>
  );
};
