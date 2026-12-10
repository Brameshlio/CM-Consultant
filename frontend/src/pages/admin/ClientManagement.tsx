import React, { useEffect, useState } from 'react';
import { User, ClientDetail } from '../../types';
import api from '../../services/api';
import { EnquiryStatusBadge, AppointmentStatusBadge } from '../../components/StatusBadges';
import { Search, Users, Eye, X, Building, Mail, Phone, Calendar, MessageSquare } from 'lucide-react';

export const ClientManagement: React.FC = () => {
  const [clients, setClients] = useState<User[]>([]);
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedClientDetail, setSelectedClientDetail] = useState<ClientDetail | null>(null);
  const [loadingDetail, setLoadingDetail] = useState(false);

  const fetchClients = async () => {
    try {
      setLoading(true);
      const params: any = {};
      if (searchTerm) params.search = searchTerm;

      const res = await api.get('/admin/clients', { params });
      setClients(res.data);
    } catch (err) {
      console.error('Failed to fetch clients:', err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchClients();
  }, []);

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    fetchClients();
  };

  const openClientProfile = async (clientId: number) => {
    setLoadingDetail(true);
    try {
      const res = await api.get(`/admin/clients/${clientId}`);
      setSelectedClientDetail(res.data);
    } catch (err) {
      console.error('Failed to load client details:', err);
      alert('Could not fetch client profile details.');
    } finally {
      setLoadingDetail(false);
    }
  };

  return (
    <div className="space-y-6 animate-fade-in">
      
      {/* Header & Search */}
      <div className="bg-white p-6 rounded-2xl border border-gray-200 shadow-sm space-y-4">
        <div>
          <h2 className="text-xl font-extrabold text-[#1a1a2e]">Client Directory</h2>
          <p className="text-xs text-gray-500 mt-0.5">
            Registered client list, company portfolios, enquiry track record, and appointment logs.
          </p>
        </div>

        <form onSubmit={handleSearch} className="flex gap-3 pt-2 border-t border-gray-100">
          <div className="relative flex-1">
            <Search className="w-4 h-4 text-gray-400 absolute left-3.5 top-3" />
            <input
              type="text"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              placeholder="Search by client name, email, phone, or company..."
              className="w-full pl-10 pr-4 py-2.5 bg-gray-50 border border-gray-200 rounded-xl text-xs focus:ring-2 focus:ring-[#c9a84c] outline-none"
            />
          </div>
          <button
            type="submit"
            className="bg-[#1a1a2e] text-white font-bold text-xs px-6 py-2.5 rounded-xl hover:bg-[#16213e] transition-colors"
          >
            Search
          </button>
        </form>
      </div>

      {/* Clients Table */}
      <div className="bg-white rounded-2xl border border-gray-200 shadow-sm overflow-hidden">
        {loading ? (
          <div className="py-20 text-center text-xs text-gray-500">Loading client directory...</div>
        ) : clients.length === 0 ? (
          <div className="py-12 text-center text-xs text-gray-500">No registered clients found.</div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="bg-gray-50 border-b border-gray-200 text-[11px] font-bold text-gray-500 uppercase tracking-wider">
                  <th className="py-3.5 px-6">ID</th>
                  <th className="py-3.5 px-6">Client Name</th>
                  <th className="py-3.5 px-6">Company / Enterprise</th>
                  <th className="py-3.5 px-6">Contact Info</th>
                  <th className="py-3.5 px-6">Registration Date</th>
                  <th className="py-3.5 px-6 text-right">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-100 text-xs">
                {clients.map((c) => (
                  <tr key={c.id} className="hover:bg-gray-50/80 transition-colors">
                    <td className="py-4 px-6 font-mono font-bold text-gray-600">USR-#{c.id}</td>
                    <td className="py-4 px-6 font-bold text-gray-900">{c.name}</td>
                    <td className="py-4 px-6 text-gray-700">{c.business_name || 'N/A'}</td>
                    <td className="py-4 px-6 text-gray-600">
                      <div>{c.email}</div>
                      <div className="text-[11px] text-gray-400">{c.phone}</div>
                    </td>
                    <td className="py-4 px-6 text-gray-500">
                      {new Date(c.created_at).toLocaleDateString()}
                    </td>
                    <td className="py-4 px-6 text-right">
                      <button
                        onClick={() => openClientProfile(c.id)}
                        className="bg-[#1a1a2e] text-white hover:bg-[#16213e] px-3.5 py-1.5 rounded-lg text-xs font-bold transition-colors inline-flex items-center space-x-1"
                      >
                        <Eye className="w-3.5 h-3.5 text-[#c9a84c]" />
                        <span>View History</span>
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>

      {/* Client Detail Modal */}
      {selectedClientDetail && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm animate-fade-in">
          <div className="bg-white rounded-2xl max-w-3xl w-full p-6 sm:p-8 space-y-6 shadow-2xl relative max-h-[90vh] overflow-y-auto">
            
            <div className="flex items-center justify-between border-b border-gray-100 pb-4">
              <div className="flex items-center space-x-3">
                <div className="w-10 h-10 rounded-full bg-[#1a1a2e] text-[#c9a84c] flex items-center justify-center font-bold text-lg">
                  {selectedClientDetail.client.name.charAt(0).toUpperCase()}
                </div>
                <div>
                  <h3 className="text-xl font-bold text-gray-900">
                    {selectedClientDetail.client.name}
                  </h3>
                  <p className="text-xs text-gray-500">
                    Client ID: USR-#{selectedClientDetail.client.id}
                  </p>
                </div>
              </div>
              <button
                onClick={() => setSelectedClientDetail(null)}
                className="text-gray-400 hover:text-gray-600 p-1"
              >
                <X className="w-6 h-6" />
              </button>
            </div>

            {/* Profile Overview */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 bg-gray-50 p-4 rounded-xl text-xs">
              <div>
                <span className="text-gray-400 block font-semibold">Email</span>
                <span className="font-bold text-gray-900">{selectedClientDetail.client.email}</span>
              </div>
              <div>
                <span className="text-gray-400 block font-semibold">Phone</span>
                <span className="font-bold text-gray-900">{selectedClientDetail.client.phone}</span>
              </div>
              <div>
                <span className="text-gray-400 block font-semibold">Company</span>
                <span className="font-bold text-gray-900">{selectedClientDetail.client.business_name || 'Individual'}</span>
              </div>
            </div>

            {/* Enquiries History */}
            <div className="space-y-3">
              <h4 className="font-bold text-[#1a1a2e] text-sm flex items-center">
                <MessageSquare className="w-4 h-4 mr-2 text-[#c9a84c]" />
                Enquiry Track Record ({selectedClientDetail.enquiries.length})
              </h4>

              {selectedClientDetail.enquiries.length === 0 ? (
                <p className="text-xs text-gray-500 bg-gray-50 p-4 rounded-xl text-center">
                  No enquiries recorded.
                </p>
              ) : (
                <div className="space-y-2 max-h-48 overflow-y-auto">
                  {selectedClientDetail.enquiries.map((e) => (
                    <div
                      key={e.id}
                      className="p-3 bg-gray-50 rounded-xl border border-gray-100 text-xs flex justify-between items-center"
                    >
                      <div>
                        <span className="font-bold text-gray-900">{e.service_name}</span>
                        <p className="text-gray-500 line-clamp-1">{e.message}</p>
                      </div>
                      <EnquiryStatusBadge status={e.status} />
                    </div>
                  ))}
                </div>
              )}
            </div>

            {/* Appointments History */}
            <div className="space-y-3 pt-4 border-t border-gray-100">
              <h4 className="font-bold text-[#1a1a2e] text-sm flex items-center">
                <Calendar className="w-4 h-4 mr-2 text-[#c9a84c]" />
                Appointment History ({selectedClientDetail.appointments.length})
              </h4>

              {selectedClientDetail.appointments.length === 0 ? (
                <p className="text-xs text-gray-500 bg-gray-50 p-4 rounded-xl text-center">
                  No appointments scheduled.
                </p>
              ) : (
                <div className="space-y-2 max-h-48 overflow-y-auto">
                  {selectedClientDetail.appointments.map((a) => (
                    <div
                      key={a.id}
                      className="p-3 bg-gray-50 rounded-xl border border-gray-100 text-xs flex justify-between items-center"
                    >
                      <div>
                        <span className="font-bold text-gray-900">{a.service_name}</span>
                        <p className="text-gray-500">
                          {a.appointment_date} @ {a.appointment_time}
                        </p>
                      </div>
                      <AppointmentStatusBadge status={a.status} />
                    </div>
                  ))}
                </div>
              )}
            </div>

            <div className="pt-4 border-t border-gray-100 flex justify-end">
              <button
                onClick={() => setSelectedClientDetail(null)}
                className="px-6 py-2.5 bg-[#1a1a2e] text-white font-bold text-xs rounded-xl hover:bg-[#16213e]"
              >
                Close Profile
              </button>
            </div>

          </div>
        </div>
      )}

    </div>
  );
};
