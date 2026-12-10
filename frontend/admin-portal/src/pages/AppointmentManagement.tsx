import React, { useEffect, useState } from 'react';
import { Appointment, AppointmentStatus, Service, User } from '../types';
import api from '../services/api';
import { AppointmentStatusBadge } from '../components/StatusBadges';
import { Plus, Edit3, X } from 'lucide-react';

export const AppointmentManagement: React.FC = () => {
  const [appointments, setAppointments] = useState<Appointment[]>([]);
  const [services, setServices] = useState<Service[]>([]);
  const [clients, setClients] = useState<User[]>([]);
  const [loading, setLoading] = useState(true);
  const [statusFilter, setStatusFilter] = useState<string>('');

  const [showCreateModal, setShowCreateModal] = useState(false);
  const [selectedAppointment, setSelectedAppointment] = useState<Appointment | null>(null);

  const [createForm, setCreateForm] = useState({ user_id: '', service_id: '', appointment_date: '', appointment_time: '10:00 AM', notes: '' });
  const [editForm, setEditForm] = useState({ status: 'CONFIRMED' as AppointmentStatus, appointment_date: '', appointment_time: '', notes: '' });
  const [saving, setSaving] = useState(false);

  const today = new Date().toISOString().split('T')[0];

  const fetchAppointments = async () => {
    try {
      setLoading(true);
      const params: any = {};
      if (statusFilter) params.status = statusFilter;
      const res = await api.get('/admin/appointments', { params });
      setAppointments(res.data);
    } catch (err) {
      console.error('Failed to load appointments:', err);
    } finally {
      setLoading(false);
    }
  };

  const fetchDependencies = async () => {
    try {
      const [sRes, cRes] = await Promise.all([api.get('/services'), api.get('/admin/clients')]);
      setServices(sRes.data);
      setClients(cRes.data);
      if (sRes.data.length > 0) setCreateForm((prev) => ({ ...prev, service_id: sRes.data[0].id.toString() }));
      if (cRes.data.length > 0) setCreateForm((prev) => ({ ...prev, user_id: cRes.data[0].id.toString() }));
    } catch (err) {
      console.error('Failed to fetch dependencies:', err);
    }
  };

  useEffect(() => {
    fetchAppointments();
    fetchDependencies();
  }, [statusFilter]);

  const handleCreateSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (createForm.appointment_date < today) {
      alert('Date cannot be in the past.');
      return;
    }
    setSaving(true);
    try {
      const res = await api.post('/admin/appointments', {
        user_id: parseInt(createForm.user_id, 10),
        service_id: parseInt(createForm.service_id, 10),
        appointment_date: createForm.appointment_date,
        appointment_time: createForm.appointment_time,
        notes: createForm.notes,
      });
      setAppointments([res.data, ...appointments]);
      setShowCreateModal(false);
      alert('Appointment created successfully.');
    } catch (err: any) {
      alert('Failed to create appointment.');
    } finally {
      setSaving(false);
    }
  };

  const openEditModal = (apt: Appointment) => {
    setSelectedAppointment(apt);
    setEditForm({
      status: apt.status,
      appointment_date: apt.appointment_date,
      appointment_time: apt.appointment_time,
      notes: apt.notes || '',
    });
  };

  const handleEditSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!selectedAppointment) return;
    setSaving(true);
    try {
      const res = await api.put(`/admin/appointments/${selectedAppointment.id}`, editForm);
      setAppointments((prev) => prev.map((item) => (item.id === selectedAppointment.id ? res.data : item)));
      setSelectedAppointment(null);
      alert('Appointment updated successfully.');
    } catch (err) {
      alert('Failed to update appointment.');
    } finally {
      setSaving(false);
    }
  };

  return (
    <div className="space-y-6 animate-fade-in">
      <div className="bg-white p-6 rounded-[20px] border border-[#E7E5E7] flex justify-between items-center">
        <div>
          <h2 className="text-xl font-extrabold text-[#171717]">Appointment Schedule</h2>
          <p className="text-xs text-[#5F5F6B] mt-0.5">Manage consultation bookings and confirmed meetings.</p>
        </div>
        <div className="flex items-center space-x-3">
          <select
            value={statusFilter}
            onChange={(e) => setStatusFilter(e.target.value)}
            className="px-4 py-2.5 bg-[#F8F9FB] border border-[#E7E5E7] rounded-xl text-xs font-semibold outline-none"
          >
            <option value="">All Statuses</option>
            <option value="PENDING">PENDING</option>
            <option value="CONFIRMED">CONFIRMED</option>
            <option value="COMPLETED">COMPLETED</option>
            <option value="CANCELLED">CANCELLED</option>
          </select>
          <button
            onClick={() => setShowCreateModal(true)}
            className="bg-[#6C4FF7] text-white font-bold text-xs px-5 py-2.5 rounded-full shadow flex items-center space-x-1.5"
          >
            <Plus className="w-4 h-4" />
            <span>New Appointment</span>
          </button>
        </div>
      </div>

      <div className="bg-white rounded-[20px] border border-[#E7E5E7] overflow-hidden">
        {loading ? (
          <div className="py-20 text-center text-xs text-[#5F5F6B]">Loading schedule...</div>
        ) : appointments.length === 0 ? (
          <div className="py-12 text-center text-xs text-[#5F5F6B]">No appointments scheduled.</div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="bg-[#F8F9FB] border-b border-[#E7E5E7] text-[11px] font-bold text-[#5F5F6B] uppercase">
                  <th className="py-3.5 px-6">ID</th>
                  <th className="py-3.5 px-6">Client</th>
                  <th className="py-3.5 px-6">Service</th>
                  <th className="py-3.5 px-6">Date & Time</th>
                  <th className="py-3.5 px-6">Status</th>
                  <th className="py-3.5 px-6 text-right">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#E7E5E7] text-xs">
                {appointments.map((a) => (
                  <tr key={a.id} className="hover:bg-gray-50">
                    <td className="py-4 px-6 font-mono font-bold text-gray-600">APT-#{a.id}</td>
                    <td className="py-4 px-6 font-bold text-[#171717]">{a.client_name}</td>
                    <td className="py-4 px-6 text-[#171717]">{a.service_name}</td>
                    <td className="py-4 px-6 font-semibold text-[#171717]">{a.appointment_date} @ {a.appointment_time}</td>
                    <td className="py-4 px-6"><AppointmentStatusBadge status={a.status} /></td>
                    <td className="py-4 px-6 text-right">
                      <button
                        onClick={() => openEditModal(a)}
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

      {showCreateModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-xs animate-fade-in">
          <div className="bg-white rounded-[24px] max-w-lg w-full p-6 sm:p-8 space-y-6 shadow-2xl">
            <div className="flex justify-between items-center border-b border-[#E7E5E7] pb-4">
              <h3 className="text-xl font-bold text-[#171717]">Book Client Appointment</h3>
              <button onClick={() => setShowCreateModal(false)} className="text-gray-400 hover:text-gray-600"><X className="w-6 h-6" /></button>
            </div>
            <form onSubmit={handleCreateSubmit} className="space-y-4 text-xs font-semibold">
              <div>
                <label className="block text-[#171717] uppercase mb-1">Client *</label>
                <select
                  required
                  value={createForm.user_id}
                  onChange={(e) => setCreateForm({ ...createForm, user_id: e.target.value })}
                  className="w-full px-4 py-2.5 border border-[#E7E5E7] rounded-xl outline-none"
                >
                  {clients.map((c) => (
                    <option key={c.id} value={c.id}>{c.name} ({c.email})</option>
                  ))}
                </select>
              </div>

              <div>
                <label className="block text-[#171717] uppercase mb-1">Service *</label>
                <select
                  required
                  value={createForm.service_id}
                  onChange={(e) => setCreateForm({ ...createForm, service_id: e.target.value })}
                  className="w-full px-4 py-2.5 border border-[#E7E5E7] rounded-xl outline-none"
                >
                  {services.map((s) => (
                    <option key={s.id} value={s.id}>{s.name}</option>
                  ))}
                </select>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-[#171717] uppercase mb-1">Date *</label>
                  <input
                    type="date"
                    required
                    min={today}
                    value={createForm.appointment_date}
                    onChange={(e) => setCreateForm({ ...createForm, appointment_date: e.target.value })}
                    className="w-full px-4 py-2.5 border border-[#E7E5E7] rounded-xl outline-none"
                  />
                </div>
                <div>
                  <label className="block text-[#171717] uppercase mb-1">Time *</label>
                  <select
                    value={createForm.appointment_time}
                    onChange={(e) => setCreateForm({ ...createForm, appointment_time: e.target.value })}
                    className="w-full px-4 py-2.5 border border-[#E7E5E7] rounded-xl outline-none"
                  >
                    <option value="10:00 AM">10:00 AM</option>
                    <option value="11:30 AM">11:30 AM</option>
                    <option value="02:00 PM">02:00 PM</option>
                    <option value="04:00 PM">04:00 PM</option>
                  </select>
                </div>
              </div>

              <div>
                <label className="block text-[#171717] uppercase mb-1">Notes</label>
                <textarea
                  rows={2}
                  value={createForm.notes}
                  onChange={(e) => setCreateForm({ ...createForm, notes: e.target.value })}
                  className="w-full px-4 py-2 border border-[#E7E5E7] rounded-xl outline-none"
                />
              </div>

              <div className="pt-4 flex justify-end space-x-3">
                <button type="button" onClick={() => setShowCreateModal(false)} className="px-5 py-2.5 text-[#5F5F6B] bg-gray-100 rounded-full">Cancel</button>
                <button type="submit" disabled={saving} className="px-6 py-2.5 text-white bg-[#6C4FF7] hover:bg-[#5a3ee3] rounded-full shadow">
                  {saving ? 'Saving...' : 'Create Appointment'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {selectedAppointment && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-xs animate-fade-in">
          <div className="bg-white rounded-[24px] max-w-lg w-full p-6 sm:p-8 space-y-6 shadow-2xl">
            <div className="flex justify-between items-center border-b border-[#E7E5E7] pb-4">
              <h3 className="text-xl font-bold text-[#171717]">Edit Appointment #{selectedAppointment.id}</h3>
              <button onClick={() => setSelectedAppointment(null)} className="text-gray-400 hover:text-gray-600"><X className="w-6 h-6" /></button>
            </div>
            <form onSubmit={handleEditSubmit} className="space-y-4 text-xs font-semibold">
              <div>
                <label className="block text-[#171717] uppercase mb-1">Status</label>
                <select
                  value={editForm.status}
                  onChange={(e) => setEditForm({ ...editForm, status: e.target.value as AppointmentStatus })}
                  className="w-full px-4 py-2.5 border border-[#E7E5E7] rounded-xl outline-none"
                >
                  <option value="PENDING">PENDING</option>
                  <option value="CONFIRMED">CONFIRMED</option>
                  <option value="COMPLETED">COMPLETED</option>
                  <option value="CANCELLED">CANCELLED</option>
                </select>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-[#171717] uppercase mb-1">Date</label>
                  <input
                    type="date"
                    required
                    min={today}
                    value={editForm.appointment_date}
                    onChange={(e) => setEditForm({ ...editForm, appointment_date: e.target.value })}
                    className="w-full px-4 py-2.5 border border-[#E7E5E7] rounded-xl outline-none"
                  />
                </div>
                <div>
                  <label className="block text-[#171717] uppercase mb-1">Time</label>
                  <select
                    value={editForm.appointment_time}
                    onChange={(e) => setEditForm({ ...editForm, appointment_time: e.target.value })}
                    className="w-full px-4 py-2.5 border border-[#E7E5E7] rounded-xl outline-none"
                  >
                    <option value="10:00 AM">10:00 AM</option>
                    <option value="11:30 AM">11:30 AM</option>
                    <option value="02:00 PM">02:00 PM</option>
                    <option value="04:00 PM">04:00 PM</option>
                  </select>
                </div>
              </div>

              <div>
                <label className="block text-[#171717] uppercase mb-1">Notes</label>
                <textarea
                  rows={2}
                  value={editForm.notes}
                  onChange={(e) => setEditForm({ ...editForm, notes: e.target.value })}
                  className="w-full px-4 py-2 border border-[#E7E5E7] rounded-xl outline-none"
                />
              </div>

              <div className="pt-4 flex justify-end space-x-3">
                <button type="button" onClick={() => setSelectedAppointment(null)} className="px-5 py-2.5 text-[#5F5F6B] bg-gray-100 rounded-full">Cancel</button>
                <button type="submit" disabled={saving} className="px-6 py-2.5 text-white bg-[#6C4FF7] hover:bg-[#5a3ee3] rounded-full shadow">
                  {saving ? 'Updating...' : 'Save Updates'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};
