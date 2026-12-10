import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { DashboardData } from '../../types';
import api from '../../services/api';
import { EnquiryStatusBadge, AppointmentStatusBadge } from '../../components/StatusBadges';
import { Users, MessageSquare, Clock, Calendar, ArrowRight, TrendingUp, CheckCircle } from 'lucide-react';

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

  if (loading) {
    return (
      <div className="py-20 text-center text-xs text-gray-500">
        Loading consultancy metrics...
      </div>
    );
  }

  if (!data) return null;

  return (
    <div className="space-y-8 animate-fade-in">
      
      {/* Top Banner */}
      <div className="bg-[#1a1a2e] text-white p-6 sm:p-8 rounded-2xl border border-gray-800 shadow-xl flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
        <div>
          <span className="text-xs font-semibold text-[#c9a84c] uppercase tracking-widest">
            Executive Portal Overview
          </span>
          <h2 className="text-2xl font-extrabold text-white mt-1">
            CM Consultant Operations Dashboard
          </h2>
          <p className="text-xs text-gray-400 mt-1">
            Principal Consultant: Chethan Gowda | Location: Mysuru
          </p>
        </div>

        <div className="flex items-center space-x-3">
          <Link
            to="/consultancy/enquiries"
            className="bg-[#c9a84c] text-[#1a1a2e] font-bold text-xs px-4 py-2.5 rounded-xl hover:bg-[#d4b85c] transition-colors"
          >
            Review Enquiries
          </Link>
          <Link
            to="/consultancy/analytics"
            className="bg-[#16213e] text-gray-200 border border-gray-700 font-bold text-xs px-4 py-2.5 rounded-xl hover:bg-[#1f2b47] transition-colors"
          >
            Analytics Reports
          </Link>
        </div>
      </div>

      {/* Metrics Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        <div className="bg-white p-6 rounded-2xl border border-gray-200 shadow-sm flex items-center justify-between">
          <div>
            <p className="text-xs font-semibold text-gray-500 uppercase">Total Clients</p>
            <h3 className="text-3xl font-extrabold text-[#1a1a2e] mt-1">{data.total_clients}</h3>
          </div>
          <div className="w-12 h-12 rounded-xl bg-blue-50 text-blue-600 flex items-center justify-center">
            <Users className="w-6 h-6" />
          </div>
        </div>

        <div className="bg-white p-6 rounded-2xl border border-gray-200 shadow-sm flex items-center justify-between">
          <div>
            <p className="text-xs font-semibold text-gray-500 uppercase">Total Enquiries</p>
            <h3 className="text-3xl font-extrabold text-[#1a1a2e] mt-1">{data.total_enquiries}</h3>
          </div>
          <div className="w-12 h-12 rounded-xl bg-purple-50 text-purple-600 flex items-center justify-center">
            <MessageSquare className="w-6 h-6" />
          </div>
        </div>

        <div className="bg-white p-6 rounded-2xl border border-gray-200 shadow-sm flex items-center justify-between">
          <div>
            <p className="text-xs font-semibold text-gray-500 uppercase">Pending Enquiries</p>
            <h3 className="text-3xl font-extrabold text-amber-600 mt-1">{data.pending_enquiries}</h3>
          </div>
          <div className="w-12 h-12 rounded-xl bg-amber-50 text-amber-600 flex items-center justify-center">
            <Clock className="w-6 h-6" />
          </div>
        </div>

        <div className="bg-white p-6 rounded-2xl border border-gray-200 shadow-sm flex items-center justify-between">
          <div>
            <p className="text-xs font-semibold text-gray-500 uppercase">Upcoming Sessions</p>
            <h3 className="text-3xl font-extrabold text-emerald-600 mt-1">
              {data.upcoming_appointments}
            </h3>
          </div>
          <div className="w-12 h-12 rounded-xl bg-emerald-50 text-emerald-600 flex items-center justify-center">
            <Calendar className="w-6 h-6" />
          </div>
        </div>
      </div>

      {/* Lists Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        
        {/* Recent Enquiries Table */}
        <div className="bg-white p-6 rounded-2xl border border-gray-200 shadow-sm space-y-4">
          <div className="flex items-center justify-between border-b border-gray-100 pb-3">
            <h3 className="font-bold text-[#1a1a2e] text-base">Recent Client Enquiries</h3>
            <Link
              to="/consultancy/enquiries"
              className="text-xs font-bold text-[#c9a84c] hover:underline"
            >
              Manage All
            </Link>
          </div>

          {data.recent_enquiries.length === 0 ? (
            <div className="text-center py-8 text-xs text-gray-500">No enquiries submitted yet.</div>
          ) : (
            <div className="divide-y divide-gray-100">
              {data.recent_enquiries.map((e) => (
                <div key={e.id} className="py-3 flex items-center justify-between">
                  <div>
                    <div className="flex items-center space-x-2">
                      <span className="font-bold text-gray-900 text-xs">{e.client_name || e.name}</span>
                      <EnquiryStatusBadge status={e.status} />
                    </div>
                    <p className="text-[11px] text-gray-500 mt-0.5 line-clamp-1">
                      {e.service_name} — {e.message}
                    </p>
                  </div>
                  <span className="text-[10px] text-gray-400">
                    {new Date(e.created_at).toLocaleDateString()}
                  </span>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Upcoming Appointments List */}
        <div className="bg-white p-6 rounded-2xl border border-gray-200 shadow-sm space-y-4">
          <div className="flex items-center justify-between border-b border-gray-100 pb-3">
            <h3 className="font-bold text-[#1a1a2e] text-base">Upcoming Appointments</h3>
            <Link
              to="/consultancy/appointments"
              className="text-xs font-bold text-[#c9a84c] hover:underline"
            >
              View Schedule
            </Link>
          </div>

          {data.upcoming_appointments_list.length === 0 ? (
            <div className="text-center py-8 text-xs text-gray-500">
              No upcoming appointments scheduled.
            </div>
          ) : (
            <div className="divide-y divide-gray-100">
              {data.upcoming_appointments_list.map((a) => (
                <div key={a.id} className="py-3 flex items-center justify-between">
                  <div>
                    <div className="flex items-center space-x-2">
                      <span className="font-bold text-gray-900 text-xs">{a.client_name}</span>
                      <AppointmentStatusBadge status={a.status} />
                    </div>
                    <p className="text-[11px] text-gray-500 mt-0.5">
                      Service: <strong>{a.service_name}</strong>
                    </p>
                  </div>
                  <div className="text-right text-xs">
                    <span className="font-bold text-[#1a1a2e] block">{a.appointment_date}</span>
                    <span className="text-[10px] text-gray-500">{a.appointment_time}</span>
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
