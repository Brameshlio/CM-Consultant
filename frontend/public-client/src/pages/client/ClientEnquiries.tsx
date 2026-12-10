import React, { useEffect, useState } from 'react';
import { Enquiry } from '../../types';
import api from '../../services/api';
import { EnquiryStatusBadge } from '../../components/StatusBadges';
import { MessageSquare, Clock, PlusCircle } from 'lucide-react';
import { Link } from 'react-router-dom';

export const ClientEnquiries: React.FC = () => {
  const [enquiries, setEnquiries] = useState<Enquiry[]>([]);
  const [loading, setLoading] = useState(true);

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

  return (
    <div className="space-y-8 animate-fade-in">
      <div className="flex justify-between items-center bg-white p-6 rounded-[20px] border border-[#E7E5E7]">
        <div>
          <h1 className="text-2xl font-extrabold text-[#171717]">My Consultation</h1>
          <p className="text-xs text-[#5F5F6B] mt-1">Track submitted enquiries and review consultant feedback.</p>
        </div>
        <Link
          to="/book-consultation"
          className="bg-[#6C4FF7] hover:bg-[#5a3ee3] text-white font-bold text-xs px-5 py-2.5 rounded-full shadow flex items-center space-x-2 shrink-0"
        >
          <PlusCircle className="w-4 h-4" />
          <span>New Request</span>
        </Link>
      </div>

      {loading ? (
        <div className="py-20 text-center text-xs text-[#5F5F6B]">Loading enquiries...</div>
      ) : enquiries.length === 0 ? (
        <div className="bg-white p-12 rounded-[20px] border border-[#E7E5E7] text-center space-y-3">
          <MessageSquare className="w-12 h-12 text-gray-300 mx-auto" />
          <h3 className="text-base font-bold text-[#171717]">No Enquiries Submitted</h3>
          <p className="text-xs text-[#5F5F6B]">You have not submitted any consultation enquiries yet.</p>
        </div>
      ) : (
        <div className="space-y-4">
          {enquiries.map((e) => (
            <div key={e.id} className="bg-white rounded-[20px] p-6 border border-[#E7E5E7] space-y-4 shadow-xs">
              <div className="flex justify-between items-center border-b border-[#E7E5E7] pb-3">
                <span className="text-xs font-mono font-bold text-gray-500">ENQ-#{e.id}</span>
                <EnquiryStatusBadge status={e.status} />
              </div>
              <div>
                <h3 className="font-bold text-[#171717] text-base">{e.service_name}</h3>
                <p className="text-xs text-[#5F5F6B] leading-relaxed mt-1">{e.message}</p>
              </div>
              <div className="pt-2 text-[11px] text-[#5F5F6B] flex justify-between border-t border-[#E7E5E7]">
                <span>Preferred Date: <strong>{e.preferred_date || 'N/A'}</strong></span>
                <span>Submitted: {new Date(e.created_at).toLocaleDateString()}</span>
              </div>
              {e.admin_notes && (
                <div className="bg-[#EEE9FF] border border-[#6C4FF7]/20 p-3 rounded-xl text-xs text-[#6C4FF7]">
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
