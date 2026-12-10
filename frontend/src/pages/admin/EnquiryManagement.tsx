import React, { useEffect, useState } from 'react';
import { Enquiry, EnquiryStatus } from '../../types';
import api from '../../services/api';
import { EnquiryStatusBadge } from '../../components/StatusBadges';
import { Search, Filter, MessageSquare, Edit3, X, Check, FileText } from 'lucide-react';

export const EnquiryManagement: React.FC = () => {
  const [enquiries, setEnquiries] = useState<Enquiry[]>([]);
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState('');
  const [statusFilter, setStatusFilter] = useState<string>('');
  const [selectedEnquiry, setSelectedEnquiry] = useState<Enquiry | null>(null);

  // Edit Modal state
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
      console.error('Failed to load enquiries:', err);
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

      // Update list state locally
      setEnquiries((prev) =>
        prev.map((item) => (item.id === selectedEnquiry.id ? res.data : item))
      );
      setSelectedEnquiry(res.data);
      alert('Enquiry status updated successfully.');
    } catch (err) {
      console.error('Failed to update status:', err);
      alert('Failed to update enquiry status.');
    } finally {
      setUpdating(false);
    }
  };

  return (
    <div className="space-y-6 animate-fade-in">
      
      {/* Header & Controls */}
      <div className="bg-white p-6 rounded-2xl border border-gray-200 shadow-sm space-y-4">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <h2 className="text-xl font-extrabold text-[#1a1a2e]">Enquiry Management</h2>
            <p className="text-xs text-gray-500 mt-0.5">
              Review incoming consultation requests, update workflow status, and record internal notes.
            </p>
          </div>
        </div>

        {/* Filter & Search Bar */}
        <form onSubmit={handleSearchSubmit} className="flex flex-col sm:flex-row items-center gap-3 pt-2 border-t border-gray-100">
          <div className="relative flex-1 w-full">
            <Search className="w-4 h-4 text-gray-400 absolute left-3.5 top-3" />
            <input
              type="text"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              placeholder="Search by client name, email, or message..."
              className="w-full pl-10 pr-4 py-2.5 bg-gray-50 border border-gray-200 rounded-xl text-xs focus:ring-2 focus:ring-[#c9a84c] outline-none"
            />
          </div>

          <div className="flex items-center space-x-2 w-full sm:w-auto">
            <div className="relative flex-1 sm:w-48">
              <Filter className="w-4 h-4 text-gray-400 absolute left-3 top-3" />
              <select
                value={statusFilter}
                onChange={(e) => setStatusFilter(e.target.value)}
                className="w-full pl-9 pr-4 py-2.5 bg-gray-50 border border-gray-200 rounded-xl text-xs focus:ring-2 focus:ring-[#c9a84c] outline-none"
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
              className="bg-[#1a1a2e] text-white font-bold text-xs px-5 py-2.5 rounded-xl hover:bg-[#16213e] transition-colors shrink-0"
            >
              Search
            </button>
          </div>
        </form>
      </div>

      {/* Enquiries Table */}
      <div className="bg-white rounded-2xl border border-gray-200 shadow-sm overflow-hidden">
        {loading ? (
          <div className="py-20 text-center text-xs text-gray-500">Loading enquiries...</div>
        ) : enquiries.length === 0 ? (
          <div className="py-12 text-center text-xs text-gray-500">
            No enquiries match the current filters.
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="bg-gray-50 border-b border-gray-200 text-[11px] font-bold text-gray-500 uppercase tracking-wider">
                  <th className="py-3.5 px-6">ID</th>
                  <th className="py-3.5 px-6">Client / Contact</th>
                  <th className="py-3.5 px-6">Service Requested</th>
                  <th className="py-3.5 px-6">Preferred Date</th>
                  <th className="py-3.5 px-6">Status</th>
                  <th className="py-3.5 px-6 text-right">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-100 text-xs">
                {enquiries.map((e) => (
                  <tr key={e.id} className="hover:bg-gray-50/80 transition-colors">
                    <td className="py-4 px-6 font-mono font-bold text-gray-600">#{e.id}</td>
                    <td className="py-4 px-6">
                      <p className="font-bold text-gray-900">{e.client_name || e.name}</p>
                      <p className="text-[11px] text-gray-500">{e.email} • {e.phone}</p>
                      {e.business_name && (
                        <span className="text-[10px] text-[#c9a84c] font-semibold block">
                          Company: {e.business_name}
                        </span>
                      )}
                    </td>
                    <td className="py-4 px-6 font-semibold text-gray-800">{e.service_name}</td>
                    <td className="py-4 px-6 text-gray-600">
                      {e.preferred_date || 'N/A'} {e.preferred_time && `(${e.preferred_time})`}
                    </td>
                    <td className="py-4 px-6">
                      <EnquiryStatusBadge status={e.status} />
                    </td>
                    <td className="py-4 px-6 text-right">
                      <button
                        onClick={() => openDetails(e)}
                        className="bg-[#1a1a2e] text-white hover:bg-[#16213e] px-3.5 py-1.5 rounded-lg text-xs font-bold transition-colors inline-flex items-center space-x-1"
                      >
                        <Edit3 className="w-3.5 h-3.5 text-[#c9a84c]" />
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

      {/* Enquiry Detail & Status Update Modal */}
      {selectedEnquiry && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm animate-fade-in">
          <div className="bg-white rounded-2xl max-w-2xl w-full p-6 sm:p-8 space-y-6 shadow-2xl relative max-h-[90vh] overflow-y-auto">
            
            <div className="flex items-center justify-between border-b border-gray-100 pb-4">
              <div>
                <span className="text-xs font-bold text-[#c9a84c] uppercase tracking-wider">
                  ENQUIRY DETAIL #{selectedEnquiry.id}
                </span>
                <h3 className="text-xl font-bold text-gray-900">
                  {selectedEnquiry.service_name}
                </h3>
              </div>
              <button
                onClick={() => setSelectedEnquiry(null)}
                className="text-gray-400 hover:text-gray-600 p-1"
              >
                <X className="w-6 h-6" />
              </button>
            </div>

            {/* Client Info Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 bg-gray-50 p-4 rounded-xl text-xs">
              <div>
                <span className="text-gray-400 block font-semibold">Client Name</span>
                <span className="font-bold text-gray-900 text-sm">{selectedEnquiry.client_name || selectedEnquiry.name}</span>
              </div>
              <div>
                <span className="text-gray-400 block font-semibold">Email & Phone</span>
                <span className="font-semibold text-gray-800">{selectedEnquiry.email} • {selectedEnquiry.phone}</span>
              </div>
              <div>
                <span className="text-gray-400 block font-semibold">Company</span>
                <span className="font-semibold text-gray-800">{selectedEnquiry.business_name || 'N/A'}</span>
              </div>
              <div>
                <span className="text-gray-400 block font-semibold">Submitted Date</span>
                <span className="font-semibold text-gray-800">{new Date(selectedEnquiry.created_at).toLocaleString()}</span>
              </div>
            </div>

            {/* Message */}
            <div className="space-y-1">
              <label className="text-xs font-bold text-gray-700 uppercase tracking-wider">
                Client Requirement Message
              </label>
              <div className="bg-gray-50 p-4 rounded-xl text-xs text-gray-800 leading-relaxed border border-gray-200">
                {selectedEnquiry.message}
              </div>
            </div>

            {/* Administrative Update Section */}
            <div className="space-y-4 pt-4 border-t border-gray-100">
              <h4 className="font-bold text-[#1a1a2e] text-sm">Administrative Status & Notes</h4>

              <div>
                <label className="block text-xs font-bold text-gray-700 uppercase tracking-wider mb-2">
                  Update Enquiry Status
                </label>
                <select
                  value={editStatus}
                  onChange={(e) => setEditStatus(e.target.value as EnquiryStatus)}
                  className="w-full px-4 py-2.5 bg-white border border-gray-300 rounded-xl text-xs font-semibold focus:ring-2 focus:ring-[#c9a84c] outline-none"
                >
                  <option value="NEW">NEW — Initial Submission</option>
                  <option value="CONTACTED">CONTACTED — Client Reached Out</option>
                  <option value="SCHEDULED">SCHEDULED — Session Formatted</option>
                  <option value="COMPLETED">COMPLETED — Consultation Completed</option>
                  <option value="CLOSED">CLOSED — Enquiry Concluded</option>
                </select>
              </div>

              <div>
                <label className="block text-xs font-bold text-gray-700 uppercase tracking-wider mb-2">
                  Internal Admin Notes
                </label>
                <textarea
                  rows={3}
                  value={adminNotes}
                  onChange={(e) => setAdminNotes(e.target.value)}
                  placeholder="Record internal consultation notes, phone summary, or follow-up tasks..."
                  className="w-full px-4 py-2.5 border border-gray-300 rounded-xl text-xs focus:ring-2 focus:ring-[#c9a84c] outline-none"
                />
              </div>
            </div>

            {/* Actions */}
            <div className="pt-4 border-t border-gray-100 flex justify-end space-x-3">
              <button
                onClick={() => setSelectedEnquiry(null)}
                className="px-5 py-2.5 text-xs font-bold text-gray-600 hover:text-gray-800 bg-gray-100 rounded-xl"
              >
                Cancel
              </button>
              <button
                onClick={handleUpdateStatus}
                disabled={updating}
                className="px-6 py-2.5 text-xs font-bold text-[#1a1a2e] bg-[#c9a84c] hover:bg-[#d4b85c] rounded-xl shadow transition-colors flex items-center space-x-1.5 disabled:opacity-50"
              >
                <Check className="w-4 h-4" />
                <span>{updating ? 'Saving...' : 'Save Changes'}</span>
              </button>
            </div>

          </div>
        </div>
      )}

    </div>
  );
};
