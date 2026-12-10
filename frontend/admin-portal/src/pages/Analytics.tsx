import React, { useEffect, useState } from 'react';
import api from '../services/api';
import {
  TrendingUp,
  BarChart3,
  Users,
  MessageSquare,
  Calendar,
  Layers,
  PieChart,
  RefreshCw
} from 'lucide-react';

interface AnalyticsData {
  enquiries_by_month: { month: string; count: number }[];
  appointments_by_month: { month: string; count: number }[];
  popular_services: { name: string; count: number }[];
  enquiry_statuses: { status: string; count: number }[];
  clients_by_month: { month: string; count: number }[];
}

export const Analytics: React.FC = () => {
  const [data, setData] = useState<AnalyticsData | null>(null);
  const [loading, setLoading] = useState<boolean>(true);

  const fetchAnalytics = async () => {
    setLoading(true);
    try {
      const res = await api.get('/admin/analytics');
      setData(res.data);
    } catch (err) {
      console.error('Failed to fetch analytics', err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchAnalytics();
  }, []);

  if (loading) {
    return (
      <div className="flex items-center justify-center h-64">
        <div className="animate-spin rounded-full h-10 w-10 border-t-2 border-b-2 border-[#6C4FF7]"></div>
      </div>
    );
  }

  const maxServiceCount = data?.popular_services?.reduce((max, s) => Math.max(max, s.count), 1) || 1;
  const totalEnquiryCount = data?.enquiry_statuses?.reduce((acc, s) => acc + s.count, 0) || 0;

  return (
    <div className="space-y-8">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-[#17152A]">Performance Analytics</h1>
          <p className="text-[#5F5F6B] text-sm">
            Insights on client acquisition, service demand, and consultation volume.
          </p>
        </div>
        <button
          onClick={fetchAnalytics}
          className="inline-flex items-center gap-2 text-sm font-semibold text-[#6C4FF7] bg-[#EEE9FF] hover:bg-[#E2DBFF] px-4 py-2.5 rounded-xl transition-colors self-start sm:self-auto"
        >
          <RefreshCw className="w-4 h-4" />
          Refresh Analytics
        </button>
      </div>

      {/* Summary KPI Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="bg-white p-6 rounded-2xl border border-[#E7E5E7] shadow-xs flex items-center gap-4">
          <div className="w-12 h-12 rounded-xl bg-[#EEE9FF] text-[#6C4FF7] flex items-center justify-center font-bold">
            <MessageSquare className="w-6 h-6" />
          </div>
          <div>
            <p className="text-xs font-semibold text-[#5F5F6B] uppercase tracking-wider">Total Enquiries</p>
            <h3 className="text-2xl font-black text-[#17152A]">{totalEnquiryCount}</h3>
          </div>
        </div>

        <div className="bg-white p-6 rounded-2xl border border-[#E7E5E7] shadow-xs flex items-center gap-4">
          <div className="w-12 h-12 rounded-xl bg-emerald-50 text-emerald-600 flex items-center justify-center font-bold">
            <TrendingUp className="w-6 h-6" />
          </div>
          <div>
            <p className="text-xs font-semibold text-[#5F5F6B] uppercase tracking-wider">Popular Services Tracked</p>
            <h3 className="text-2xl font-black text-[#17152A]">{data?.popular_services?.length || 0}</h3>
          </div>
        </div>

        <div className="bg-white p-6 rounded-2xl border border-[#E7E5E7] shadow-xs flex items-center gap-4">
          <div className="w-12 h-12 rounded-xl bg-purple-50 text-purple-600 flex items-center justify-center font-bold">
            <Users className="w-6 h-6" />
          </div>
          <div>
            <p className="text-xs font-semibold text-[#5F5F6B] uppercase tracking-wider">Active Client Base</p>
            <h3 className="text-2xl font-black text-[#17152A]">
              {data?.clients_by_month?.reduce((acc, c) => acc + c.count, 0) || 0}
            </h3>
          </div>
        </div>
      </div>

      {/* Two Column Layout */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {/* Popular Services Demand */}
        <div className="bg-white p-6 rounded-2xl border border-[#E7E5E7] shadow-xs">
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-lg font-bold text-[#17152A] flex items-center gap-2">
              <Layers className="w-5 h-5 text-[#6C4FF7]" />
              Most Requested Consultancy Services
            </h2>
          </div>
          {data?.popular_services && data.popular_services.length > 0 ? (
            <div className="space-y-4">
              {data.popular_services.map((service, idx) => {
                const percentage = Math.round((service.count / maxServiceCount) * 100);
                return (
                  <div key={idx} className="space-y-1.5">
                    <div className="flex justify-between text-sm font-semibold">
                      <span className="text-[#17152A]">{service.name}</span>
                      <span className="text-[#6C4FF7]">{service.count} requests</span>
                    </div>
                    <div className="w-full bg-[#F7F5FF] h-3 rounded-full overflow-hidden">
                      <div
                        className="bg-[#6C4FF7] h-full rounded-full transition-all duration-500"
                        style={{ width: `${percentage}%` }}
                      ></div>
                    </div>
                  </div>
                );
              })}
            </div>
          ) : (
            <p className="text-sm text-gray-500 py-6 text-center">No service request data recorded yet.</p>
          )}
        </div>

        {/* Enquiry Status Distribution */}
        <div className="bg-white p-6 rounded-2xl border border-[#E7E5E7] shadow-xs">
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-lg font-bold text-[#17152A] flex items-center gap-2">
              <PieChart className="w-5 h-5 text-[#6C4FF7]" />
              Enquiry Status Distribution
            </h2>
          </div>
          {data?.enquiry_statuses && data.enquiry_statuses.length > 0 ? (
            <div className="space-y-4">
              {data.enquiry_statuses.map((item, idx) => {
                const pct = totalEnquiryCount > 0 ? Math.round((item.count / totalEnquiryCount) * 100) : 0;
                let colorClass = 'bg-blue-500';
                if (item.status === 'CONVERTED') colorClass = 'bg-emerald-500';
                if (item.status === 'CLOSED') colorClass = 'bg-gray-400';
                if (item.status === 'IN_PROGRESS') colorClass = 'bg-amber-500';
                if (item.status === 'CONTACTED') colorClass = 'bg-indigo-500';

                return (
                  <div key={idx} className="p-4 rounded-xl bg-[#F8F9FB] border border-[#E7E5E7] flex items-center justify-between">
                    <div className="flex items-center gap-3">
                      <div className={`w-3.5 h-3.5 rounded-full ${colorClass}`}></div>
                      <span className="font-bold text-[#17152A] text-sm">{item.status}</span>
                    </div>
                    <div className="flex items-center gap-4">
                      <span className="text-sm font-semibold text-[#5F5F6B]">{item.count} total</span>
                      <span className="text-xs font-bold px-2.5 py-1 rounded-full bg-white text-[#6C4FF7] border border-[#E7E5E7]">
                        {pct}%
                      </span>
                    </div>
                  </div>
                );
              })}
            </div>
          ) : (
            <p className="text-sm text-gray-500 py-6 text-center">No enquiry status metrics yet.</p>
          )}
        </div>
      </div>

      {/* Monthly Trends Table / Visual Bars */}
      <div className="bg-white p-6 rounded-2xl border border-[#E7E5E7] shadow-xs">
        <h2 className="text-lg font-bold text-[#17152A] flex items-center gap-2 mb-6">
          <BarChart3 className="w-5 h-5 text-[#6C4FF7]" />
          Monthly Growth & Activity Trends
        </h2>
        <div className="overflow-x-auto">
          <table className="w-full text-left text-sm border-collapse">
            <thead>
              <tr className="border-b border-[#E7E5E7] text-[#5F5F6B] uppercase text-xs tracking-wider">
                <th className="py-3 px-4">Month</th>
                <th className="py-3 px-4">New Enquiries</th>
                <th className="py-3 px-4">Appointments Scheduled</th>
                <th className="py-3 px-4">New Registrations</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#E7E5E7]">
              {data?.enquiries_by_month && data.enquiries_by_month.length > 0 ? (
                data.enquiries_by_month.map((row, idx) => {
                  const apptRow = data.appointments_by_month.find((a) => a.month === row.month);
                  const clientRow = data.clients_by_month.find((c) => c.month === row.month);
                  return (
                    <tr key={idx} className="hover:bg-[#F8F9FB]">
                      <td className="py-3 px-4 font-bold text-[#17152A]">{row.month}</td>
                      <td className="py-3 px-4">
                        <span className="inline-flex items-center gap-1.5 font-bold text-[#6C4FF7]">
                          <MessageSquare className="w-3.5 h-3.5" />
                          {row.count}
                        </span>
                      </td>
                      <td className="py-3 px-4">
                        <span className="inline-flex items-center gap-1.5 font-bold text-amber-600">
                          <Calendar className="w-3.5 h-3.5" />
                          {apptRow?.count || 0}
                        </span>
                      </td>
                      <td className="py-3 px-4">
                        <span className="inline-flex items-center gap-1.5 font-bold text-emerald-600">
                          <Users className="w-3.5 h-3.5" />
                          {clientRow?.count || 0}
                        </span>
                      </td>
                    </tr>
                  );
                })
              ) : (
                <tr>
                  <td colSpan={4} className="py-6 text-center text-gray-500">
                    No historical monthly activity records present.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};
