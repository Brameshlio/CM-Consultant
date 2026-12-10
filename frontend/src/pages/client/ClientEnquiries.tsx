import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { Enquiry } from '../../types';
import api from '../../services/api';
import { EnquiryStatusBadge } from '../../components/StatusBadges';
import { MessageSquare, Calendar, PlusCircle, Search, Clock } from 'lucide-react';

export const ClientEnquiries: React.FC = () => {
  const [enquiries, setEnquiries] = useState<Enquiry[]>([]);
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState('');

  useEffect(() => {
    const fetchEnquiries = async () => {
      try {
        const res = await api.get('/enquiries/my');
        setEnquiries(res.data);
      } catch (err) {
        console.error('Failed to fetch enquiries:', err);
      } finally {
        setLoading(false);
      }
    };

    fetchEnquiries();
  }, []);

  const filteredEnquiries = enquiries.filter(
    (e) =>
      e.service_name?.toLowerCase().includes(searchTerm.toLowerCase()) ||
      e.message.toLowerCase().includes(searchTerm.toLowerCase()) ||
      e.status.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="space-y-8 animate-fade-in">
      
      {/* Header Bar */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 bg-white p-6 rounded-2xl border border-gray-200 shadow-sm">
        <div>
          <h1 className="text-2xl font-extrabold text-[#1a1a2e]">My Consultation Enquiries</h1>
          <p className="text-xs text-gray-500 mt-1">
            Track the status of all submitted enquiries and strategic advisory requests.
          </p>
        </div>

        <Link
          to="/book-consultation"
          className="bg-[#c9a84c] hover:bg-[#d4b85c] text-[#1a1a2e] font-bold text-xs px-5 py-2.5 rounded-xl transition-all shadow flex items-center justify-center space-x-2 shrink-0"
        >
          <PlusCircle className="w-4 h-4" />
          <span>New Enquiry</span>
        </Link>
      </div>

      {/* Search Filter */}
      <div className="relative max-w-md">
        <Search className="w-4 h-4 text-gray-400 absolute left-3.5 top-3" />
        <input
          type="text"
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          placeholder="Filter enquiries by service, message, status..."
          className="w-full pl-10 pr-4 py-2 bg-white border border-gray-200 rounded-xl text-xs focus:ring-2 focus:ring-[#c9a84c] outline-none"
        />
      </div>

      {/* Enquiries List / Table */}
      {loading ? (
        <div className="py-20 text-center text-xs text-gray-500">Loading enquiries...</div>
      ) : filteredEnquiries.length === 0 ? (
        <div className="bg-white p-12 rounded-2xl border border-gray-200 text-center space-y-4 shadow-sm">
          <MessageSquare className="w-12 h-12 text-gray-300 mx-auto" />
          <h3 className="text-base font-bold text-gray-800">No Enquiries Found</h3>
          <p className="text-xs text-gray-500 max-w-sm mx-auto">
            {searchTerm ? 'No enquiries match your search filter.' : 'You have not submitted any consultation enquiries yet.'}
          </p>
          {!searchTerm && (
            <Link
              to="/book-consultation"
              className="inline-block bg-[#1a1a2e] text-white text-xs font-bold px-6 py-2.5 rounded-xl hover:bg-[#16213e]"
            >
              Submit First Enquiry
            </Link>
          )}
        </div>
      ) : (
        <div className="grid grid-cols-1 gap-6">
          {filteredEnquiries.map((e) => (
            <div
              key={e.id}
              className="bg-white rounded-2xl p-6 border border-gray-200 shadow-sm hover:shadow-md transition-all space-y-4"
            >
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-gray-100 pb-3">
                <div className="flex items-center space-x-3">
                  <span className="text-xs font-mono font-bold bg-gray-100 text-gray-700 px-2.5 py-1 rounded">
                    ENQ-#{e.id}
                  </span>
                  <h3 className="font-bold text-[#1a1a2e] text-base">
                    {e.service_name || 'Consultancy Request'}
                  </h3>
                </div>

                <div className="flex items-center space-x-2">
                  <EnquiryStatusBadge status={e.status} />
                </div>
              </div>

              <div className="space-y-2 text-xs text-gray-600">
                <p className="font-medium text-gray-800 leading-relaxed">{e.message}</p>
              </div>

              <div className="pt-3 border-t border-gray-100 flex flex-wrap items-center justify-between text-[11px] text-gray-500 gap-2">
                <div className="flex items-center space-x-4">
                  <span>
                    📅 Preferred Date:{' '}
                    <strong className="text-gray-700">{e.preferred_date || 'N/A'}</strong>
                  </span>
                  <span>
                    ⏰ Slot:{' '}
                    <strong className="text-gray-700">{e.preferred_time || 'N/A'}</strong>
                  </span>
                </div>

                <div className="flex items-center space-x-1 text-gray-400">
                  <Clock className="w-3.5 h-3.5" />
                  <span>Submitted: {new Date(e.created_at).toLocaleString()}</span>
                </div>
              </div>

              {e.admin_notes && (
                <div className="bg-amber-50 border border-amber-200 p-3 rounded-xl text-xs text-amber-900">
                  <strong>Consultant Notes:</strong> {e.admin_notes}
                </div>
              )}
            </div>
          ))}
        </div>
      )}

    </div>
  );
};
