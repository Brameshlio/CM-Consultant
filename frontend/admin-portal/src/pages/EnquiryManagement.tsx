import React, { useEffect, useState } from 'react';
import { Enquiry, EnquiryStatus } from '../types';
import api from '../services/api';
import { EnquiryStatusBadge } from '../components/StatusBadges';
import { Search, Filter, Edit3, X, Check } from 'lucide-react';

export const EnquiryManagement: React.FC = () => {
  const [enquiries, setEnquiries] = useState<Enquiry[]>([]);
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState('');
  const [statusFilter, setStatusFilter] = useState<string>('');
  const [selectedEnquiry, setSelectedEnquiry] = useState<Enquiry | null>(null);

  const [editStatus, setEditStatus] = useState<EnquiryStatus>('NEW');
  const [adminNotes, setAdminNotes] = useState('');
  const [updating, setUpdating] = useState(false);

  const fetchEnquiries = async () => {
    try {
      setLoading(true);
      const params: any = {};
      if (statusFilter) params.status = statusFilter;
      if (searchTerm) params.search = searchTerm;
      const res = await api.get('/admin/enquiries', { params });
      setEnquiries(res.data);
    } catch (err) {
      console.error('Failed to fetch enquiries:', err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchEnquiries();
  }, [statusFilter]);

  const handleSearchSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    fetchEnquiries();
  };

  const openDetails = (enquiry: Enquiry) => {
    setSelectedEnquiry(enquiry);
    setEditStatus(enquiry.status);
    setAdminNotes(enquiry.admin_notes || '');
  };

  const handleUpdateStatus = async () => {
    if (!selectedEnquiry) return;
    setUpdating(true);
    try {
      const res = await api.put(`/admin/enquiries/${selectedEnquiry.id}/status`, {
        status: editStatus,
        admin_notes: adminNotes,
      });
      setEnquiries((prev) => prev.map((item) => (item.id === selectedEnquiry.id ? res.data : item)));
      setSelectedEnquiry(res.data);
      alert('Enquiry updated successfully.');
    } catch (err) {
      alert('Failed to update enquiry status.');
    } finally {
      setUpdating(false);
    }
  };

  return (
    <div className="space-y-6 animate-fade-in">
      <div className="bg-white p-6 rounded-[20px] border border-[#E7E5E7] space-y-4">
        <h2 className="text-xl font-extrabold text-[#171717]">Enquiry Management</h2>
        <form onSubmit={handleSearchSubmit} className="flex flex-col sm:flex-row items-center gap-3 pt-2 border-t border-[#E7E5E7]">
          <div className="relative flex-1 w-full">
            <Search className="w-4 h-4 text-gray-400 absolute left-3.5 top-3" />
            <input
              type="text"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              placeholder="Search client name, email, or message..."
              className="w-full pl-10 pr-4 py-2.5 bg-[#F8F9FB] border border-[#E7E5E7] rounded-xl text-xs outline-none focus:ring-2 focus:ring-[#6C4FF7]"
            />
          </div>
          <div className="flex items-center space-x-2 w-full sm:w-auto">
            <div className="relative flex-1 sm:w-48">
              <Filter className="w-4 h-4 text-gray-400 absolute left-3 top-3" />
              <select
                value={statusFilter}
                onChange={(e) => setStatusFilter(e.target.value)}
                className="w-full pl-9 pr-4 py-2.5 bg-[#F8F9FB] border border-[#E7E5E7] rounded-xl text-xs outline-none focus:ring-2 focus:ring-[#6C4FF7]"
              >
                <option value="">All Statuses</option>
                <option value="NEW">NEW</option>
                <option value="CONTACTED">CONTACTED</option>
                <option value="SCHEDULED">SCHEDULED</option>
                <option value="COMPLETED">COMPLETED</option>
                <option value="CLOSED">CLOSED</option>
              </select>
            </div>
            <button
              type="submit"
              className="bg-[#17152A] text-white font-bold text-xs px-5 py-2.5 rounded-xl shrink-0"
            >
              Search
            </button>
          </div>
        </form>
      </div>

      <div className="bg-white rounded-[20px] border border-[#E7E5E7] overflow-hidden">
        {loading ? (
          <div className="py-20 text-center text-xs text-[#5F5F6B]">Loading enquiries...</div>
        ) : enquiries.length === 0 ? (
          <div className="py-12 text-center text-xs text-[#5F5F6B]">No enquiries found matching filters.</div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="bg-[#F8F9FB] border-b border-[#E7E5E7] text-[11px] font-bold text-[#5F5F6B] uppercase">
                  <th className="py-3.5 px-6">ID</th>
                  <th className="py-3.5 px-6">Client / Contact</th>
                  <th className="py-3.5 px-6">Service Requested</th>
                  <th className="py-3.5 px-6">Preferred Date</th>
                  <th className="py-3.5 px-6">Status</th>
                  <th className="py-3.5 px-6 text-right">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#E7E5E7] text-xs">
                {enquiries.map((e) => (
                  <tr key={e.id} className="hover:bg-gray-50">
                    <td className="py-4 px-6 font-mono font-bold text-gray-600">#{e.id}</td>
                    <td className="py-4 px-6">
                      <p className="font-bold text-[#171717]">{e.client_name || e.name}</p>
                      <p className="text-[11px] text-[#5F5F6B]">{e.email} • {e.phone}</p>
                      {e.business_name && <span className="text-[10px] text-[#6C4FF7] font-semibold block">Company: {e.business_name}</span>}
                    </td>
                    <td className="py-4 px-6 font-semibold text-[#171717]">{e.service_name}</td>
                    <td className="py-4 px-6 text-[#5F5F6B]">{e.preferred_date || 'N/A'} {e.preferred_time && `(${e.preferred_time})`}</td>
                    <td className="py-4 px-6"><EnquiryStatusBadge status={e.status} /></td>
                    <td className="py-4 px-6 text-right">
                      <button
                        onClick={() => openDetails(e)}
                        className="bg-[#17152A] text-white hover:bg-black px-3.5 py-1.5 rounded-lg text-xs font-bold transition-colors inline-flex items-center space-x-1"
                      >
                        <Edit3 className="w-3.5 h-3.5 text-[#A994FF]" />
                        <span>Manage</span>
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>

      {selectedEnquiry && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-xs animate-fade-in">
          <div className="bg-white rounded-[24px] max-w-2xl w-full p-6 sm:p-8 space-y-6 shadow-2xl relative max-h-[90vh] overflow-y-auto">
            <div className="flex items-center justify-between border-b border-[#E7E5E7] pb-4">
              <div>
                <span className="text-xs font-bold text-[#6C4FF7] uppercase">ENQUIRY #{selectedEnquiry.id}</span>
                <h3 className="text-xl font-bold text-[#171717]">{selectedEnquiry.service_name}</h3>
              </div>
              <button onClick={() => setSelectedEnquiry(null)} className="text-gray-400 hover:text-gray-600"><X className="w-6 h-6" /></button>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 bg-[#F8F9FB] p-4 rounded-2xl text-xs">
              <div><span className="text-[#5F5F6B] block font-semibold">Client</span><span className="font-bold text-[#171717] text-sm">{selectedEnquiry.client_name || selectedEnquiry.name}</span></div>
              <div><span className="text-[#5F5F6B] block font-semibold">Email & Phone</span><span className="font-semibold text-[#171717]">{selectedEnquiry.email} • {selectedEnquiry.phone}</span></div>
              <div><span className="text-[#5F5F6B] block font-semibold">Company</span><span className="font-semibold text-[#171717]">{selectedEnquiry.business_name || 'N/A'}</span></div>
              <div><span className="text-[#5F5F6B] block font-semibold">Submitted</span><span className="font-semibold text-[#171717]">{new Date(selectedEnquiry.created_at).toLocaleString()}</span></div>
            </div>

            <div className="space-y-1">
              <label className="text-xs font-bold text-[#171717] uppercase">Message</label>
              <div className="bg-[#F8F9FB] p-4 rounded-xl text-xs text-[#171717] border border-[#E7E5E7]">{selectedEnquiry.message}</div>
            </div>

            <div className="space-y-4 pt-4 border-t border-[#E7E5E7]">
              <h4 className="font-bold text-[#171717] text-sm">Status & Consultant Notes</h4>
              <div>
                <label className="block text-xs font-bold text-[#171717] uppercase mb-2">Update Status</label>
                <select
                  value={editStatus}
                  onChange={(e) => setEditStatus(e.target.value as EnquiryStatus)}
                  className="w-full px-4 py-2.5 bg-white border border-[#E7E5E7] rounded-xl text-xs font-semibold outline-none focus:ring-2 focus:ring-[#6C4FF7]"
                >
                  <option value="NEW">NEW — Initial</option>
                  <option value="CONTACTED">CONTACTED — Client Reached</option>
                  <option value="SCHEDULED">SCHEDULED — Session Formatted</option>
                  <option value="COMPLETED">COMPLETED — Done</option>
                  <option value="CLOSED">CLOSED — Closed</option>
                </select>
              </div>

              <div>
                <label className="block text-xs font-bold text-[#171717] uppercase mb-2">Internal Notes</label>
                <textarea
                  rows={3}
                  value={adminNotes}
                  onChange={(e) => setAdminNotes(e.target.value)}
                  placeholder="Record consultant notes..."
                  className="w-full px-4 py-2.5 border border-[#E7E5E7] rounded-xl text-xs outline-none focus:ring-2 focus:ring-[#6C4FF7]"
                />
              </div>
            </div>

            <div className="pt-4 border-t border-[#E7E5E7] flex justify-end space-x-3">
              <button onClick={() => setSelectedEnquiry(null)} className="px-5 py-2.5 text-xs font-bold text-[#5F5F6B] bg-gray-100 rounded-full">Cancel</button>
              <button onClick={handleUpdateStatus} disabled={updating} className="px-6 py-2.5 text-xs font-bold text-white bg-[#6C4FF7] hover:bg-[#5a3ee3] rounded-full shadow flex items-center space-x-1.5">
                <Check className="w-4 h-4" />
                <span>{updating ? 'Saving...' : 'Save Updates'}</span>
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
