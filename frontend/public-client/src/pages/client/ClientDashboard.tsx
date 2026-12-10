import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import { Enquiry, Appointment } from '../../types';
import api from '../../services/api';
import { EnquiryStatusBadge, AppointmentStatusBadge } from '../../components/StatusBadges';
import { MessageSquare, Calendar, CheckCircle2, Clock, PlusCircle, ArrowRight } from 'lucide-react';

export const ClientDashboard: React.FC = () => {
  const { user } = useAuth();
  const [enquiries, setEnquiries] = useState<Enquiry[]>([]);
  const [appointments, setAppointments] = useState<Appointment[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const [enqRes, appRes] = await Promise.all([
          api.get('/enquiries/my'),
          api.get('/appointments/my'),
        ]);
        setEnquiries(enqRes.data);
        setAppointments(appRes.data);
      } catch (err) {
        console.error('Failed to load client data:', err);
      } finally {
        setLoading(false);
      }
    };
    fetchData();
  }, []);

  const totalEnquiries = enquiries.length;
  const pendingEnquiries = enquiries.filter((e) => ['NEW', 'CONTACTED'].includes(e.status)).length;
  const upcomingAppointments = appointments.filter((a) => ['PENDING', 'CONFIRMED'].includes(a.status)).length;
  const completedConsultations = appointments.filter((a) => a.status === 'COMPLETED').length;
  const recentEnquiries = enquiries.slice(0, 3);
  const nextAppointment = appointments.find((a) => ['PENDING', 'CONFIRMED'].includes(a.status));

  return (
    <div className="space-y-8 animate-fade-in">
      {/* Welcome Banner */}
      <div className="bg-[#17152A] text-white p-8 rounded-[24px] shadow-xl flex flex-col md:flex-row justify-between items-start md:items-center gap-6">
        <div>
          <span className="text-xs font-bold text-[#A994FF] uppercase tracking-widest">Client Portal</span>
          <h1 className="text-3xl font-extrabold text-white mt-1">Welcome, {user?.name}</h1>
          <p className="text-xs text-gray-300 mt-1">
            Business: <strong className="text-white">{user?.business_name || 'Individual'}</strong> | Email: {user?.email}
          </p>
        </div>
        <Link
          to="/book-consultation"
          className="bg-[#6C4FF7] hover:bg-[#5a3ee3] text-white font-bold px-6 py-3 rounded-full text-xs shadow flex items-center space-x-2 shrink-0"
        >
          <PlusCircle className="w-4 h-4" />
          <span>Book Consultation</span>
        </Link>
      </div>

      {/* Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        <div className="bg-white p-6 rounded-[20px] border border-[#E7E5E7] flex items-center justify-between shadow-xs">
          <div>
            <p className="text-xs font-semibold text-[#5F5F6B] uppercase">Total Enquiries</p>
            <h3 className="text-3xl font-extrabold text-[#171717] mt-1">{totalEnquiries}</h3>
          </div>
          <div className="w-12 h-12 rounded-2xl bg-[#EEE9FF] text-[#6C4FF7] flex items-center justify-center font-bold">
            <MessageSquare className="w-6 h-6" />
          </div>
        </div>

        <div className="bg-white p-6 rounded-[20px] border border-[#E7E5E7] flex items-center justify-between shadow-xs">
          <div>
            <p className="text-xs font-semibold text-[#5F5F6B] uppercase">Pending Enquiries</p>
            <h3 className="text-3xl font-extrabold text-[#D99000] mt-1">{pendingEnquiries}</h3>
          </div>
          <div className="w-12 h-12 rounded-2xl bg-amber-50 text-amber-600 flex items-center justify-center font-bold">
            <Clock className="w-6 h-6" />
          </div>
        </div>

        <div className="bg-white p-6 rounded-[20px] border border-[#E7E5E7] flex items-center justify-between shadow-xs">
          <div>
            <p className="text-xs font-semibold text-[#5F5F6B] uppercase">Upcoming Sessions</p>
            <h3 className="text-3xl font-extrabold text-[#6C4FF7] mt-1">{upcomingAppointments}</h3>
          </div>
          <div className="w-12 h-12 rounded-2xl bg-[#EEE9FF] text-[#6C4FF7] flex items-center justify-center font-bold">
            <Calendar className="w-6 h-6" />
          </div>
        </div>

        <div className="bg-white p-6 rounded-[20px] border border-[#E7E5E7] flex items-center justify-between shadow-xs">
          <div>
            <p className="text-xs font-semibold text-[#5F5F6B] uppercase">Completed</p>
            <h3 className="text-3xl font-extrabold text-[#238B6E] mt-1">{completedConsultations}</h3>
          </div>
          <div className="w-12 h-12 rounded-2xl bg-emerald-50 text-[#238B6E] flex items-center justify-center font-bold">
            <CheckCircle2 className="w-6 h-6" />
          </div>
        </div>
      </div>

      {/* Main Sections */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {/* Next Appointment */}
        <div className="bg-white p-6 rounded-[20px] border border-[#E7E5E7] space-y-4">
          <h3 className="font-bold text-[#171717] text-base border-b border-[#E7E5E7] pb-3">Next Scheduled Appointment</h3>
          {nextAppointment ? (
            <div className="bg-[#F7F5FF] border border-[#EEE9FF] p-5 rounded-2xl space-y-2">
              <div className="flex items-center space-x-2">
                <AppointmentStatusBadge status={nextAppointment.status} />
                <span className="text-xs font-bold text-[#171717]">APT-#{nextAppointment.id}</span>
              </div>
              <h4 className="font-bold text-[#171717] text-base">{nextAppointment.service_name}</h4>
              <p className="text-xs text-[#5F5F6B]">
                📅 Date: <strong>{nextAppointment.appointment_date}</strong> | ⏰ Time: <strong>{nextAppointment.appointment_time}</strong>
              </p>
              <p className="text-xs text-[#5F5F6B]">Consultant: <strong className="text-[#171717]">Chethan Gowda</strong></p>
            </div>
          ) : (
            <div className="text-center py-6 text-xs text-[#5F5F6B] bg-[#F7F5FF] rounded-2xl">
              No upcoming appointments scheduled yet.{' '}
              <Link to="/book-consultation" className="text-[#6C4FF7] font-bold hover:underline">
                Book consultation
              </Link>
            </div>
          )}
        </div>

        {/* Recent Enquiries */}
        <div className="bg-white p-6 rounded-[20px] border border-[#E7E5E7] space-y-4">
          <div className="flex items-center justify-between border-b border-[#E7E5E7] pb-3">
            <h3 className="font-bold text-[#171717] text-base">Recent Enquiries</h3>
            <Link to="/my-enquiries" className="text-xs font-bold text-[#6C4FF7] hover:underline">
              View All ({totalEnquiries})
            </Link>
          </div>
          {loading ? (
            <div className="py-6 text-center text-xs text-[#5F5F6B]">Loading...</div>
          ) : recentEnquiries.length === 0 ? (
            <div className="text-center py-6 text-xs text-[#5F5F6B] bg-[#F7F5FF] rounded-2xl">
              No enquiries submitted yet.
            </div>
          ) : (
            <div className="space-y-3">
              {recentEnquiries.map((e) => (
                <div key={e.id} className="p-4 bg-[#F7F5FF] rounded-2xl border border-[#EEE9FF] flex justify-between items-center">
                  <div>
                    <div className="flex items-center space-x-2">
                      <span className="text-xs font-bold text-[#171717]">{e.service_name}</span>
                      <EnquiryStatusBadge status={e.status} />
                    </div>
                    <p className="text-xs text-[#5F5F6B] line-clamp-1 mt-1">{e.message}</p>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
