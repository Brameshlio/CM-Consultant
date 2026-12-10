import React, { useEffect, useState } from 'react';
import { User, ClientDetail } from '../types';
import api from '../services/api';
import { EnquiryStatusBadge, AppointmentStatusBadge } from '../components/StatusBadges';
import { Search, Eye, X, MessageSquare, Calendar } from 'lucide-react';

export const ClientManagement: React.FC = () => {
  const [clients, setClients] = useState<User[]>([]);
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedClientDetail, setSelectedClientDetail] = useState<ClientDetail | null>(null);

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
    try {
      const res = await api.get(`/admin/clients/${clientId}`);
      setSelectedClientDetail(res.data);
    } catch (err) {
      alert('Could not fetch client profile details.');
    }
  };

  return (
    <div className="space-y-6 animate-fade-in">
      <div className="bg-white p-6 rounded-[20px] border border-[#E7E5E7] space-y-4">
        <h2 className="text-xl font-extrabold text-[#171717]">Client Directory</h2>
        <form onSubmit={handleSearch} className="flex gap-3 pt-2 border-t border-[#E7E5E7]">
          <div className="relative flex-1">
            <Search className="w-4 h-4 text-gray-400 absolute left-3.5 top-3" />
            <input
              type="text"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              placeholder="Search client name, email, phone, or company..."
              className="w-full pl-10 pr-4 py-2.5 bg-[#F8F9FB] border border-[#E7E5E7] rounded-xl text-xs outline-none focus:ring-2 focus:ring-[#6C4FF7]"
            />
          </div>
          <button type="submit" className="bg-[#17152A] text-white font-bold text-xs px-6 py-2.5 rounded-xl">Search</button>
        </form>
      </div>

      <div className="bg-white rounded-[20px] border border-[#E7E5E7] overflow-hidden">
        {loading ? (
          <div className="py-20 text-center text-xs text-[#5F5F6B]">Loading client directory...</div>
        ) : clients.length === 0 ? (
          <div className="py-12 text-center text-xs text-[#5F5F6B]">No registered clients found.</div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="bg-[#F8F9FB] border-b border-[#E7E5E7] text-[11px] font-bold text-[#5F5F6B] uppercase">
                  <th className="py-3.5 px-6">ID</th>
                  <th className="py-3.5 px-6">Client Name</th>
                  <th className="py-3.5 px-6">Company</th>
                  <th className="py-3.5 px-6">Contact</th>
                  <th className="py-3.5 px-6">Registration</th>
                  <th className="py-3.5 px-6 text-right">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#E7E5E7] text-xs">
                {clients.map((c) => (
                  <tr key={c.id} className="hover:bg-gray-50">
                    <td className="py-4 px-6 font-mono font-bold text-gray-600">USR-#{c.id}</td>
                    <td className="py-4 px-6 font-bold text-[#171717]">{c.name}</td>
                    <td className="py-4 px-6 text-[#171717]">{c.business_name || 'Individual'}</td>
                    <td className="py-4 px-6 text-[#5F5F6B]">{c.email} • {c.phone}</td>
                    <td className="py-4 px-6 text-[#5F5F6B]">{new Date(c.created_at).toLocaleDateString()}</td>
                    <td className="py-4 px-6 text-right">
                      <button
                        onClick={() => openClientProfile(c.id)}
                        className="bg-[#17152A] text-white hover:bg-black px-3.5 py-1.5 rounded-lg text-xs font-bold transition-colors inline-flex items-center space-x-1"
                      >
                        <Eye className="w-3.5 h-3.5 text-[#A994FF]" />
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

      {selectedClientDetail && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-xs animate-fade-in">
          <div className="bg-white rounded-[24px] max-w-3xl w-full p-6 sm:p-8 space-y-6 shadow-2xl relative max-h-[90vh] overflow-y-auto">
            <div className="flex items-center justify-between border-b border-[#E7E5E7] pb-4">
              <div className="flex items-center space-x-3">
                <div className="w-10 h-10 rounded-full bg-[#17152A] text-[#A994FF] flex items-center justify-center font-bold">
                  {selectedClientDetail.client.name.charAt(0).toUpperCase()}
                </div>
                <div>
                  <h3 className="text-xl font-bold text-[#171717]">{selectedClientDetail.client.name}</h3>
                  <p className="text-xs text-[#5F5F6B]">USR-#{selectedClientDetail.client.id}</p>
                </div>
              </div>
              <button onClick={() => setSelectedClientDetail(null)} className="text-gray-400 hover:text-gray-600"><X className="w-6 h-6" /></button>
            </div>

            <div className="grid grid-cols-3 gap-4 bg-[#F8F9FB] p-4 rounded-2xl text-xs">
              <div><span className="text-[#5F5F6B] block font-semibold">Email</span><span className="font-bold text-[#171717]">{selectedClientDetail.client.email}</span></div>
              <div><span className="text-[#5F5F6B] block font-semibold">Phone</span><span className="font-bold text-[#171717]">{selectedClientDetail.client.phone}</span></div>
              <div><span className="text-[#5F5F6B] block font-semibold">Company</span><span className="font-bold text-[#171717]">{selectedClientDetail.client.business_name || 'Individual'}</span></div>
            </div>

            <div className="space-y-3">
              <h4 className="font-bold text-[#171717] text-sm flex items-center">
                <MessageSquare className="w-4 h-4 mr-2 text-[#6C4FF7]" /> Enquiries History ({selectedClientDetail.enquiries.length})
              </h4>
              <div className="space-y-2 max-h-40 overflow-y-auto">
                {selectedClientDetail.enquiries.map((e) => (
                  <div key={e.id} className="p-3 bg-[#F8F9FB] rounded-xl border border-[#E7E5E7] text-xs flex justify-between items-center">
                    <div>
                      <span className="font-bold text-[#171717]">{e.service_name}</span>
                      <p className="text-[#5F5F6B] line-clamp-1">{e.message}</p>
                    </div>
                    <EnquiryStatusBadge status={e.status} />
                  </div>
                ))}
              </div>
            </div>

            <div className="space-y-3 pt-3 border-t border-[#E7E5E7]">
              <h4 className="font-bold text-[#171717] text-sm flex items-center">
                <Calendar className="w-4 h-4 mr-2 text-[#6C4FF7]" /> Appointments History ({selectedClientDetail.appointments.length})
              </h4>
              <div className="space-y-2 max-h-40 overflow-y-auto">
                {selectedClientDetail.appointments.map((a) => (
                  <div key={a.id} className="p-3 bg-[#F8F9FB] rounded-xl border border-[#E7E5E7] text-xs flex justify-between items-center">
                    <div>
                      <span className="font-bold text-[#171717]">{a.service_name}</span>
                      <p className="text-[#5F5F6B]">{a.appointment_date} @ {a.appointment_time}</p>
                    </div>
                    <AppointmentStatusBadge status={a.status} />
                  </div>
                ))}
              </div>
            </div>

            <div className="pt-4 border-t border-[#E7E5E7] flex justify-end">
              <button onClick={() => setSelectedClientDetail(null)} className="px-6 py-2.5 bg-[#17152A] text-white font-bold text-xs rounded-full">Close</button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
