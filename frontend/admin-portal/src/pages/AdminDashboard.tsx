import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { DashboardData } from '../types';
import api from '../services/api';
import { EnquiryStatusBadge, AppointmentStatusBadge } from '../components/StatusBadges';
import { Users, MessageSquare, Clock, Calendar } from 'lucide-react';

export const AdminDashboard: React.FC = () => {
  const [data, setData] = useState<DashboardData | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchDashboard = async () => {
      try {
        const res = await api.get('/admin/dashboard');
        setData(res.data);
      } catch (err) {
        console.error('Failed to load admin dashboard:', err);
      } finally {
        setLoading(false);
      }
    };
    fetchDashboard();
  }, []);

  if (loading) return <div className="py-20 text-center text-xs text-gray-500">Loading metrics...</div>;
  if (!data) return null;

  return (
    <div className="space-y-8 animate-fade-in">
      {/* Top Banner */}
      <div className="bg-[#17152A] text-white p-6 sm:p-8 rounded-[24px] shadow-xl flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
        <div>
          <span className="text-xs font-bold text-[#A994FF] uppercase tracking-widest">Executive Portal</span>
          <h2 className="text-2xl font-extrabold text-white mt-1">CM Consultant Operations Dashboard</h2>
          <p className="text-xs text-gray-300 mt-1">Principal Consultant: Chethan Gowda | Location: Mysuru</p>
        </div>

        <div className="flex items-center space-x-3">
          <Link
            to="/enquiries"
            className="bg-[#6C4FF7] text-white font-bold text-xs px-5 py-2.5 rounded-full hover:bg-[#5a3ee3] transition-colors shadow"
          >
            Review Enquiries
          </Link>
          <Link
            to="/analytics"
            className="bg-[#1F1C38] text-gray-200 border border-gray-700 font-bold text-xs px-5 py-2.5 rounded-full hover:bg-gray-800 transition-colors"
          >
            Analytics Reports
          </Link>
        </div>
      </div>

      {/* Metric Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        <div className="bg-white p-6 rounded-[20px] border border-[#E7E5E7] flex items-center justify-between shadow-xs">
          <div>
            <p className="text-xs font-semibold text-[#5F5F6B] uppercase">Total Clients</p>
            <h3 className="text-3xl font-extrabold text-[#171717] mt-1">{data.total_clients}</h3>
          </div>
          <div className="w-12 h-12 rounded-2xl bg-blue-50 text-blue-600 flex items-center justify-center">
            <Users className="w-6 h-6" />
          </div>
        </div>

        <div className="bg-white p-6 rounded-[20px] border border-[#E7E5E7] flex items-center justify-between shadow-xs">
          <div>
            <p className="text-xs font-semibold text-[#5F5F6B] uppercase">Total Enquiries</p>
            <h3 className="text-3xl font-extrabold text-[#171717] mt-1">{data.total_enquiries}</h3>
          </div>
          <div className="w-12 h-12 rounded-2xl bg-[#EEE9FF] text-[#6C4FF7] flex items-center justify-center">
            <MessageSquare className="w-6 h-6" />
          </div>
        </div>

        <div className="bg-white p-6 rounded-[20px] border border-[#E7E5E7] flex items-center justify-between shadow-xs">
          <div>
            <p className="text-xs font-semibold text-[#5F5F6B] uppercase">Pending Enquiries</p>
            <h3 className="text-3xl font-extrabold text-amber-600 mt-1">{data.pending_enquiries}</h3>
          </div>
          <div className="w-12 h-12 rounded-2xl bg-amber-50 text-amber-600 flex items-center justify-center">
            <Clock className="w-6 h-6" />
          </div>
        </div>

        <div className="bg-white p-6 rounded-[20px] border border-[#E7E5E7] flex items-center justify-between shadow-xs">
          <div>
            <p className="text-xs font-semibold text-[#5F5F6B] uppercase">Upcoming Sessions</p>
            <h3 className="text-3xl font-extrabold text-[#238B6E] mt-1">{data.upcoming_appointments}</h3>
          </div>
          <div className="w-12 h-12 rounded-2xl bg-emerald-50 text-[#238B6E] flex items-center justify-center">
            <Calendar className="w-6 h-6" />
          </div>
        </div>
      </div>

      {/* Grid: Recent Enquiries & Upcoming Appointments */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        <div className="bg-white p-6 rounded-[20px] border border-[#E7E5E7] space-y-4">
          <div className="flex items-center justify-between border-b border-[#E7E5E7] pb-3">
            <h3 className="font-bold text-[#171717] text-base">Recent Enquiries</h3>
            <Link to="/enquiries" className="text-xs font-bold text-[#6C4FF7] hover:underline">Manage All</Link>
          </div>
          {data.recent_enquiries.length === 0 ? (
            <div className="text-center py-8 text-xs text-[#5F5F6B]">No enquiries submitted yet.</div>
          ) : (
            <div className="divide-y divide-[#E7E5E7]">
              {data.recent_enquiries.map((e) => (
                <div key={e.id} className="py-3 flex justify-between items-center text-xs">
                  <div>
                    <div className="flex items-center space-x-2">
                      <span className="font-bold text-[#171717]">{e.client_name || e.name}</span>
                      <EnquiryStatusBadge status={e.status} />
                    </div>
                    <p className="text-[11px] text-[#5F5F6B] line-clamp-1 mt-0.5">{e.service_name} — {e.message}</p>
                  </div>
                  <span className="text-[10px] text-[#5F5F6B]">{new Date(e.created_at).toLocaleDateString()}</span>
                </div>
              ))}
            </div>
          )}
        </div>

        <div className="bg-white p-6 rounded-[20px] border border-[#E7E5E7] space-y-4">
          <div className="flex items-center justify-between border-b border-[#E7E5E7] pb-3">
            <h3 className="font-bold text-[#171717] text-base">Upcoming Appointments</h3>
            <Link to="/appointments" className="text-xs font-bold text-[#6C4FF7] hover:underline">View Schedule</Link>
          </div>
          {data.upcoming_appointments_list.length === 0 ? (
            <div className="text-center py-8 text-xs text-[#5F5F6B]">No upcoming appointments scheduled.</div>
          ) : (
            <div className="divide-y divide-[#E7E5E7]">
              {data.upcoming_appointments_list.map((a) => (
                <div key={a.id} className="py-3 flex justify-between items-center text-xs">
                  <div>
                    <div className="flex items-center space-x-2">
                      <span className="font-bold text-[#171717]">{a.client_name}</span>
                      <AppointmentStatusBadge status={a.status} />
                    </div>
                    <p className="text-[11px] text-[#5F5F6B] mt-0.5">Service: <strong>{a.service_name}</strong></p>
                  </div>
                  <div className="text-right">
                    <span className="font-bold text-[#171717] block">{a.appointment_date}</span>
                    <span className="text-[10px] text-[#5F5F6B]">{a.appointment_time}</span>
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
