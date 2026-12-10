import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import { Enquiry, Appointment } from '../../types';
import api from '../../services/api';
import { EnquiryStatusBadge, AppointmentStatusBadge } from '../../components/StatusBadges';
import {
  MessageSquare,
  Calendar,
  CheckCircle2,
  Clock,
  PlusCircle,
  FileText,
  User,
  ArrowRight,
} from 'lucide-react';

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
        console.error('Failed to fetch client dashboard data:', err);
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, []);

  const totalEnquiries = enquiries.length;
  const pendingEnquiries = enquiries.filter((e) => ['NEW', 'CONTACTED'].includes(e.status)).length;
  const upcomingAppointments = appointments.filter((a) =>
    ['PENDING', 'CONFIRMED'].includes(a.status)
  ).length;
  const completedConsultations = appointments.filter((a) => a.status === 'COMPLETED').length;

  const recentEnquiries = enquiries.slice(0, 3);
  const nextAppointment = appointments.find((a) => ['PENDING', 'CONFIRMED'].includes(a.status));

  return (
    <div className="space-y-8 animate-fade-in">
      
      {/* Welcome Banner */}
      <div className="bg-gradient-to-r from-[#1a1a2e] to-[#16213e] text-white p-8 rounded-2xl shadow-xl border border-gray-800 flex flex-col md:flex-row justify-between items-start md:items-center gap-6">
        <div>
          <span className="text-xs font-semibold text-[#c9a84c] uppercase tracking-widest">
            Client Portal Overview
          </span>
          <h1 className="text-3xl font-extrabold mt-1">
            Welcome, {user?.name || 'Valued Client'}
          </h1>
          <p className="text-xs text-gray-300 mt-1">
            Company: <strong className="text-white">{user?.business_name || 'N/A'}</strong> | Email: {user?.email}
          </p>
        </div>

        <Link
          to="/book-consultation"
          className="bg-[#c9a84c] hover:bg-[#d4b85c] text-[#1a1a2e] font-bold px-6 py-3 rounded-xl text-xs transition-all shadow-md flex items-center space-x-2 shrink-0"
        >
          <PlusCircle className="w-4 h-4" />
          <span>Book New Consultation</span>
        </Link>
      </div>

      {/* Metrics Cards Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        <div className="bg-white p-6 rounded-2xl border border-gray-200 shadow-sm flex items-center justify-between">
          <div>
            <p className="text-xs font-semibold text-gray-500 uppercase">Total Enquiries</p>
            <h3 className="text-3xl font-extrabold text-[#1a1a2e] mt-1">{totalEnquiries}</h3>
          </div>
          <div className="w-12 h-12 rounded-xl bg-blue-50 text-blue-600 flex items-center justify-center font-bold">
            <MessageSquare className="w-6 h-6" />
          </div>
        </div>

        <div className="bg-white p-6 rounded-2xl border border-gray-200 shadow-sm flex items-center justify-between">
          <div>
            <p className="text-xs font-semibold text-gray-500 uppercase">Pending Enquiries</p>
            <h3 className="text-3xl font-extrabold text-yellow-600 mt-1">{pendingEnquiries}</h3>
          </div>
          <div className="w-12 h-12 rounded-xl bg-yellow-50 text-yellow-600 flex items-center justify-center font-bold">
            <Clock className="w-6 h-6" />
          </div>
        </div>

        <div className="bg-white p-6 rounded-2xl border border-gray-200 shadow-sm flex items-center justify-between">
          <div>
            <p className="text-xs font-semibold text-gray-500 uppercase">Upcoming Sessions</p>
            <h3 className="text-3xl font-extrabold text-[#1a1a2e] mt-1">{upcomingAppointments}</h3>
          </div>
          <div className="w-12 h-12 rounded-xl bg-purple-50 text-purple-600 flex items-center justify-center font-bold">
            <Calendar className="w-6 h-6" />
          </div>
        </div>

        <div className="bg-white p-6 rounded-2xl border border-gray-200 shadow-sm flex items-center justify-between">
          <div>
            <p className="text-xs font-semibold text-gray-500 uppercase">Completed</p>
            <h3 className="text-3xl font-extrabold text-emerald-600 mt-1">{completedConsultations}</h3>
          </div>
          <div className="w-12 h-12 rounded-xl bg-emerald-50 text-emerald-600 flex items-center justify-center font-bold">
            <CheckCircle2 className="w-6 h-6" />
          </div>
        </div>
      </div>

      {/* Main Content Sections: Quick Actions + Recent Activity */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        
        {/* Quick Actions Panel */}
        <div className="bg-white p-6 rounded-2xl border border-gray-200 shadow-sm space-y-4">
          <h3 className="font-bold text-[#1a1a2e] text-base border-b border-gray-100 pb-3">
            Quick Actions
          </h3>

          <div className="space-y-3">
            <Link
              to="/book-consultation"
              className="flex items-center justify-between p-3.5 bg-gray-50 hover:bg-[#1a1a2e] hover:text-white rounded-xl transition-all group"
            >
              <div className="flex items-center space-x-3 text-sm font-semibold">
                <PlusCircle className="w-5 h-5 text-[#c9a84c]" />
                <span>Book Consultation</span>
              </div>
              <ArrowRight className="w-4 h-4 text-gray-400 group-hover:text-[#c9a84c]" />
            </Link>

            <Link
              to="/my-enquiries"
              className="flex items-center justify-between p-3.5 bg-gray-50 hover:bg-[#1a1a2e] hover:text-white rounded-xl transition-all group"
            >
              <div className="flex items-center space-x-3 text-sm font-semibold">
                <FileText className="w-5 h-5 text-[#c9a84c]" />
                <span>View Enquiries</span>
              </div>
              <ArrowRight className="w-4 h-4 text-gray-400 group-hover:text-[#c9a84c]" />
            </Link>

            <Link
              to="/my-appointments"
              className="flex items-center justify-between p-3.5 bg-gray-50 hover:bg-[#1a1a2e] hover:text-white rounded-xl transition-all group"
            >
              <div className="flex items-center space-x-3 text-sm font-semibold">
                <Calendar className="w-5 h-5 text-[#c9a84c]" />
                <span>View Appointments</span>
              </div>
              <ArrowRight className="w-4 h-4 text-gray-400 group-hover:text-[#c9a84c]" />
            </Link>

            <Link
              to="/profile"
              className="flex items-center justify-between p-3.5 bg-gray-50 hover:bg-[#1a1a2e] hover:text-white rounded-xl transition-all group"
            >
              <div className="flex items-center space-x-3 text-sm font-semibold">
                <User className="w-5 h-5 text-[#c9a84c]" />
                <span>Update Profile</span>
              </div>
              <ArrowRight className="w-4 h-4 text-gray-400 group-hover:text-[#c9a84c]" />
            </Link>
          </div>
        </div>

        {/* Recent Enquiries & Upcoming Appointment */}
        <div className="lg:col-span-2 space-y-8">
          
          {/* Upcoming Appointment Highlight */}
          <div className="bg-white p-6 rounded-2xl border border-gray-200 shadow-sm">
            <h3 className="font-bold text-[#1a1a2e] text-base border-b border-gray-100 pb-3 mb-4">
              Next Scheduled Appointment
            </h3>

            {nextAppointment ? (
              <div className="bg-amber-500/10 border border-amber-500/30 p-5 rounded-xl flex items-start justify-between">
                <div className="space-y-2">
                  <div className="flex items-center space-x-2">
                    <AppointmentStatusBadge status={nextAppointment.status} />
                    <span className="text-xs font-bold text-gray-700">
                      ID: #{nextAppointment.id}
                    </span>
                  </div>
                  <h4 className="font-bold text-gray-900 text-base">
                    {nextAppointment.service_name || 'Consultation Session'}
                  </h4>
                  <p className="text-xs text-gray-600">
                    📅 Date: <strong>{nextAppointment.appointment_date}</strong> | ⏰ Time: <strong>{nextAppointment.appointment_time}</strong>
                  </p>
                  <p className="text-xs text-gray-500">
                    Consultant: <strong className="text-gray-800">Chethan Gowda</strong>
                  </p>
                </div>
              </div>
            ) : (
              <div className="text-center py-6 text-xs text-gray-500 bg-gray-50 rounded-xl">
                No upcoming appointments scheduled yet.{' '}
                <Link to="/book-consultation" className="text-[#c9a84c] font-bold hover:underline">
                  Book now
                </Link>
              </div>
            )}
          </div>

          {/* Recent Enquiries List */}
          <div className="bg-white p-6 rounded-2xl border border-gray-200 shadow-sm">
            <div className="flex items-center justify-between border-b border-gray-100 pb-3 mb-4">
              <h3 className="font-bold text-[#1a1a2e] text-base">Recent Enquiries</h3>
              <Link to="/my-enquiries" className="text-xs font-bold text-[#c9a84c] hover:underline">
                View All ({totalEnquiries})
              </Link>
            </div>

            {loading ? (
              <div className="py-6 text-center text-xs text-gray-500">Loading enquiries...</div>
            ) : recentEnquiries.length === 0 ? (
              <div className="text-center py-6 text-xs text-gray-500 bg-gray-50 rounded-xl">
                No enquiries submitted yet.
              </div>
            ) : (
              <div className="space-y-3">
                {recentEnquiries.map((e) => (
                  <div
                    key={e.id}
                    className="p-4 bg-gray-50 rounded-xl border border-gray-100 flex items-center justify-between hover:bg-gray-100/80 transition-colors"
                  >
                    <div>
                      <div className="flex items-center space-x-2">
                        <span className="text-xs font-bold text-gray-900">
                          {e.service_name || 'Accounts Advisory'}
                        </span>
                        <EnquiryStatusBadge status={e.status} />
                      </div>
                      <p className="text-xs text-gray-500 mt-1 line-clamp-1">{e.message}</p>
                      <span className="text-[10px] text-gray-400">
                        Submitted: {new Date(e.created_at).toLocaleDateString()}
                      </span>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>

        </div>

      </div>

    </div>
  );
};
