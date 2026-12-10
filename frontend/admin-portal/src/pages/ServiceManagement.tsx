import React, { useEffect, useState } from 'react';
import { Service } from '../types';
import api from '../services/api';
import { Plus, Edit3, Trash2, CheckCircle, XCircle, X } from 'lucide-react';

export const ServiceManagement: React.FC = () => {
  const [services, setServices] = useState<Service[]>([]);
  const [loading, setLoading] = useState(true);

  const [showCreateModal, setShowCreateModal] = useState(false);
  const [selectedService, setSelectedService] = useState<Service | null>(null);

  const [form, setForm] = useState({ name: '', short_description: '', description: '', is_active: true });
  const [saving, setSaving] = useState(false);

  const fetchServices = async () => {
    try {
      setLoading(true);
      const res = await api.get('/admin/services');
      setServices(res.data);
    } catch (err) {
      console.error('Failed to load services:', err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchServices();
  }, []);

  const handleCreate = async (e: React.FormEvent) => {
    e.preventDefault();
    setSaving(true);
    try {
      const res = await api.post('/admin/services', form);
      setServices([...services, res.data]);
      setShowCreateModal(false);
      setForm({ name: '', short_description: '', description: '', is_active: true });
      alert('Service created successfully.');
    } catch (err: any) {
      alert('Failed to create service.');
    } finally {
      setSaving(false);
    }
  };

  const openEditModal = (service: Service) => {
    setSelectedService(service);
    setForm({
      name: service.name,
      short_description: service.short_description,
      description: service.description,
      is_active: service.is_active,
    });
  };

  const handleUpdate = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!selectedService) return;
    setSaving(true);
    try {
      const res = await api.put(`/admin/services/${selectedService.id}`, form);
      setServices((prev) => prev.map((item) => (item.id === selectedService.id ? res.data : item)));
      setSelectedService(null);
      alert('Service updated successfully.');
    } catch (err) {
      alert('Failed to update service.');
    } finally {
      setSaving(false);
    }
  };

  const handleDeactivate = async (serviceId: number) => {
    if (!window.confirm('Deactivate this service?')) return;
    try {
      await api.delete(`/admin/services/${serviceId}`);
      setServices((prev) => prev.map((item) => (item.id === serviceId ? { ...item, is_active: false } : item)));
      alert('Service deactivated.');
    } catch (err) {
      alert('Failed to deactivate service.');
    }
  };

  return (
    <div className="space-y-6 animate-fade-in">
      <div className="bg-white p-6 rounded-[20px] border border-[#E7E5E7] flex justify-between items-center">
        <div>
          <h2 className="text-xl font-extrabold text-[#171717]">Service Catalog Management</h2>
          <p className="text-xs text-[#5F5F6B] mt-0.5">Manage services visible on the public client application.</p>
        </div>
        <button
          onClick={() => {
            setForm({ name: '', short_description: '', description: '', is_active: true });
            setShowCreateModal(true);
          }}
          className="bg-[#6C4FF7] text-white font-bold text-xs px-5 py-2.5 rounded-full shadow flex items-center space-x-1.5"
        >
          <Plus className="w-4 h-4" />
          <span>Add Service</span>
        </button>
      </div>

      {loading ? (
        <div className="py-20 text-center text-xs text-[#5F5F6B]">Loading services...</div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {services.map((s) => (
            <div key={s.id} className={`bg-white rounded-[20px] p-6 border shadow-xs space-y-4 ${s.is_active ? 'border-[#E7E5E7]' : 'border-gray-300 opacity-60'}`}>
              <div className="flex justify-between items-center">
                <span className="text-xs font-mono font-bold text-gray-500">SRV-#{s.id}</span>
                {s.is_active ? (
                  <span className="px-2.5 py-0.5 text-[10px] font-bold bg-emerald-50 text-[#238B6E] rounded-full border border-emerald-200 flex items-center">
                    <CheckCircle className="w-3 h-3 mr-1" /> Active
                  </span>
                ) : (
                  <span className="px-2.5 py-0.5 text-[10px] font-bold bg-gray-100 text-gray-700 rounded-full flex items-center">
                    <XCircle className="w-3 h-3 mr-1" /> Inactive
                  </span>
                )}
              </div>
              <h3 className="font-extrabold text-[#171717] text-lg">{s.name}</h3>
              <p className="text-xs font-semibold text-[#6C4FF7]">{s.short_description}</p>
              <p className="text-xs text-[#5F5F6B] leading-relaxed line-clamp-3">{s.description}</p>
              <div className="pt-4 border-t border-[#E7E5E7] flex justify-end space-x-2">
                <button onClick={() => openEditModal(s)} className="bg-[#17152A] text-white px-3.5 py-1.5 rounded-lg text-xs font-bold">Edit</button>
                {s.is_active && (
                  <button onClick={() => handleDeactivate(s.id)} className="bg-red-50 text-red-600 px-3.5 py-1.5 rounded-lg text-xs font-bold">
                    Deactivate
                  </button>
                )}
              </div>
            </div>
          ))}
        </div>
      )}

      {showCreateModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-xs animate-fade-in">
          <div className="bg-white rounded-[24px] max-w-lg w-full p-6 sm:p-8 space-y-6 shadow-2xl">
            <div className="flex justify-between items-center border-b border-[#E7E5E7] pb-4">
              <h3 className="text-xl font-bold text-[#171717]">Add Consultancy Service</h3>
              <button onClick={() => setShowCreateModal(false)} className="text-gray-400 hover:text-gray-600"><X className="w-6 h-6" /></button>
            </div>
            <form onSubmit={handleCreate} className="space-y-4 text-xs font-semibold">
              <div>
                <label className="block text-[#171717] uppercase mb-1">Title *</label>
                <input type="text" required value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} className="w-full px-4 py-2.5 border border-[#E7E5E7] rounded-xl outline-none" />
              </div>
              <div>
                <label className="block text-[#171717] uppercase mb-1">Short Description *</label>
                <input type="text" required value={form.short_description} onChange={(e) => setForm({ ...form, short_description: e.target.value })} className="w-full px-4 py-2.5 border border-[#E7E5E7] rounded-xl outline-none" />
              </div>
              <div>
                <label className="block text-[#171717] uppercase mb-1">Full Description *</label>
                <textarea required rows={3} value={form.description} onChange={(e) => setForm({ ...form, description: e.target.value })} className="w-full px-4 py-2.5 border border-[#E7E5E7] rounded-xl outline-none" />
              </div>
              <div className="pt-4 flex justify-end space-x-3">
                <button type="button" onClick={() => setShowCreateModal(false)} className="px-5 py-2.5 text-[#5F5F6B] bg-gray-100 rounded-full">Cancel</button>
                <button type="submit" disabled={saving} className="px-6 py-2.5 text-white bg-[#6C4FF7] hover:bg-[#5a3ee3] rounded-full shadow">
                  {saving ? 'Saving...' : 'Create Service'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {selectedService && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-xs animate-fade-in">
          <div className="bg-white rounded-[24px] max-w-lg w-full p-6 sm:p-8 space-y-6 shadow-2xl">
            <div className="flex justify-between items-center border-b border-[#E7E5E7] pb-4">
              <h3 className="text-xl font-bold text-[#171717]">Edit Service #{selectedService.id}</h3>
              <button onClick={() => setSelectedService(null)} className="text-gray-400 hover:text-gray-600"><X className="w-6 h-6" /></button>
            </div>
            <form onSubmit={handleUpdate} className="space-y-4 text-xs font-semibold">
              <div>
                <label className="block text-[#171717] uppercase mb-1">Title *</label>
                <input type="text" required value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} className="w-full px-4 py-2.5 border border-[#E7E5E7] rounded-xl outline-none" />
              </div>
              <div>
                <label className="block text-[#171717] uppercase mb-1">Short Description *</label>
                <input type="text" required value={form.short_description} onChange={(e) => setForm({ ...form, short_description: e.target.value })} className="w-full px-4 py-2.5 border border-[#E7E5E7] rounded-xl outline-none" />
              </div>
              <div>
                <label className="block text-[#171717] uppercase mb-1">Full Description *</label>
                <textarea required rows={3} value={form.description} onChange={(e) => setForm({ ...form, description: e.target.value })} className="w-full px-4 py-2.5 border border-[#E7E5E7] rounded-xl outline-none" />
              </div>
              <div className="pt-4 flex justify-end space-x-3">
                <button type="button" onClick={() => setSelectedService(null)} className="px-5 py-2.5 text-[#5F5F6B] bg-gray-100 rounded-full">Cancel</button>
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
