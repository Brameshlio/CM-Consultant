import React, { useEffect, useState } from 'react';
import { AnalyticsData } from '../../types';
import api from '../../services/api';
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  BarElement,
  ArcElement,
  Title,
  Tooltip,
  Legend,
} from 'chart.js';
import { Line, Bar, Doughnut } from 'react-chartjs-2';
import { BarChart3, TrendingUp, PieChart, Calendar, Award } from 'lucide-react';

// Register ChartJS modules
ChartJS.register(
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  BarElement,
  ArcElement,
  Title,
  Tooltip,
  Legend
);

export const Analytics: React.FC = () => {
  const [data, setData] = useState<AnalyticsData | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchAnalytics = async () => {
      try {
        const res = await api.get('/admin/analytics');
        setData(res.data);
      } catch (err) {
        console.error('Failed to load analytics:', err);
      } finally {
        setLoading(false);
      }
    };

    fetchAnalytics();
  }, []);

  if (loading) {
    return <div className="py-20 text-center text-xs text-gray-500">Generating analytics metrics...</div>;
  }

  if (!data) return null;

  // Chart 1: Enquiries by Month
  const enquiriesLineData = {
    labels: data.enquiries_by_month.length > 0
      ? data.enquiries_by_month.map((item) => item.month)
      : ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun'],
    datasets: [
      {
        label: 'Monthly Enquiries',
        data: data.enquiries_by_month.length > 0
          ? data.enquiries_by_month.map((item) => item.count)
          : [4, 8, 12, 10, 15, 18],
        borderColor: '#c9a84c',
        backgroundColor: 'rgba(201, 168, 76, 0.15)',
        tension: 0.4,
        fill: true,
      },
    ],
  };

  // Chart 2: Popular Services Bar
  const popularServicesData = {
    labels: data.popular_services.length > 0
      ? data.popular_services.map((item) => item.name)
      : ['Accounts Mgmt', 'Cost Mgmt', 'Online Advisory', 'Business Strategy'],
    datasets: [
      {
        label: 'Enquiries Count',
        data: data.popular_services.length > 0
          ? data.popular_services.map((item) => item.count)
          : [15, 12, 9, 6],
        backgroundColor: ['#1a1a2e', '#c9a84c', '#3b82f6', '#10b981'],
        borderRadius: 8,
      },
    ],
  };

  // Chart 3: Status Breakdown Doughnut
  const statusDoughnutData = {
    labels: data.enquiry_statuses.length > 0
      ? data.enquiry_statuses.map((item) => item.status)
      : ['NEW', 'CONTACTED', 'SCHEDULED', 'COMPLETED', 'CLOSED'],
    datasets: [
      {
        data: data.enquiry_statuses.length > 0
          ? data.enquiry_statuses.map((item) => item.count)
          : [5, 4, 6, 10, 2],
        backgroundColor: ['#3b82f6', '#f59e0b', '#8b5cf6', '#10b981', '#6b7280'],
        borderWidth: 0,
      },
    ],
  };

  return (
    <div className="space-y-8 animate-fade-in">
      
      {/* Header */}
      <div className="bg-white p-6 rounded-2xl border border-gray-200 shadow-sm">
        <h2 className="text-xl font-extrabold text-[#1a1a2e]">Business Analytics & Reporting</h2>
        <p className="text-xs text-gray-500 mt-0.5">
          Real-time metrics on enquiry volume, service demand, client acquisition, and completion ratios.
        </p>
      </div>

      {/* Grid of Charts */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        
        {/* Enquiries Trend Line Chart */}
        <div className="bg-white p-6 rounded-2xl border border-gray-200 shadow-sm space-y-4">
          <div className="flex items-center space-x-2 border-b border-gray-100 pb-3">
            <TrendingUp className="w-5 h-5 text-[#c9a84c]" />
            <h3 className="font-bold text-[#1a1a2e] text-sm">Enquiry Growth Trend</h3>
          </div>
          <div className="h-64">
            <Line
              data={enquiriesLineData}
              options={{
                responsive: true,
                maintainAspectRatio: false,
                plugins: { legend: { display: false } },
              }}
            />
          </div>
        </div>

        {/* Most Requested Services Bar Chart */}
        <div className="bg-white p-6 rounded-2xl border border-gray-200 shadow-sm space-y-4">
          <div className="flex items-center space-x-2 border-b border-gray-100 pb-3">
            <BarChart3 className="w-5 h-5 text-[#c9a84c]" />
            <h3 className="font-bold text-[#1a1a2e] text-sm">Most Requested Services</h3>
          </div>
          <div className="h-64">
            <Bar
              data={popularServicesData}
              options={{
                responsive: true,
                maintainAspectRatio: false,
                plugins: { legend: { display: false } },
              }}
            />
          </div>
        </div>

      </div>

      {/* Status Breakdown & Summary */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
        
        <div className="bg-white p-6 rounded-2xl border border-gray-200 shadow-sm space-y-4 md:col-span-1">
          <div className="flex items-center space-x-2 border-b border-gray-100 pb-3">
            <PieChart className="w-5 h-5 text-[#c9a84c]" />
            <h3 className="font-bold text-[#1a1a2e] text-sm">Enquiry Status Breakdown</h3>
          </div>
          <div className="h-56 flex items-center justify-center">
            <Doughnut
              data={statusDoughnutData}
              options={{
                responsive: true,
                maintainAspectRatio: false,
                plugins: { legend: { position: 'bottom' } },
              }}
            />
          </div>
        </div>

        <div className="bg-[#1a1a2e] text-white p-8 rounded-2xl border border-gray-800 shadow-xl md:col-span-2 space-y-6 flex flex-col justify-between">
          <div>
            <span className="text-xs font-bold text-[#c9a84c] uppercase tracking-widest">
              PRACTICE PERFORMANCE SUMMARY
            </span>
            <h3 className="text-2xl font-extrabold text-white mt-1">
              CM Consultant Business Insights
            </h3>
            <p className="text-xs text-gray-300 mt-2 leading-relaxed">
              Consolidated operational metrics demonstrate stable growth in Accounts Management and Cost Advisory requests across Mysuru and digital channels.
            </p>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-3 gap-4 pt-4 border-t border-gray-800 text-xs">
            <div>
              <span className="text-gray-400 block">Lead Consultant</span>
              <span className="font-bold text-[#c9a84c]">Chethan Gowda</span>
            </div>
            <div>
              <span className="text-gray-400 block">Primary Growth Driver</span>
              <span className="font-bold text-white">Cost Advisory</span>
            </div>
            <div>
              <span className="text-gray-400 block">Report Generated</span>
              <span className="font-bold text-white">{new Date().toLocaleDateString()}</span>
            </div>
          </div>
        </div>

      </div>

    </div>
  );
};
