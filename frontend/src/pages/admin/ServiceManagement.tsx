import React, { useEffect, useState } from 'react';
import { Service } from '../../types';
import api from '../../services/api';
import { Briefcase, Plus, Edit3, Trash2, CheckCircle, XCircle, X, Check } from 'lucide-react';

export const ServiceManagement: React.FC = () => {
  const [services, setServices] = useState<Service[]>([]);
  const [loading, setLoading] = useState(true);

  // Modals
  const [showCreateModal, setShowCreateModal] = useState(false);
  const [selectedService, setSelectedService] = useState<Service | null>(null);

  // Form states
  const [form, setForm] = useState({
    name: '',
    short_description: '',
    description: '',
    is_active: true,
  });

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
      alert(err.response?.data?.detail || 'Failed to create service.');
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
      setServices((prev) =>
        prev.map((item) => (item.id === selectedService.id ? res.data : item))
      );
      setSelectedService(null);
      alert('Service updated successfully.');
    } catch (err: any) {
      alert(err.response?.data?.detail || 'Failed to update service.');
    } finally {
      setSaving(false);
    }
  };

  const handleDeactivate = async (serviceId: number) => {
    if (!window.confirm('Are you sure you want to deactivate this service? It will no longer appear on the public website.')) {
      return;
    }

    try {
      await api.delete(`/admin/services/${serviceId}`);
      setServices((prev) =>
        prev.map((item) => (item.id === serviceId ? { ...item, is_active: false } : item))
      );
      alert('Service deactivated successfully.');
    } catch (err) {
      alert('Failed to deactivate service.');
    }
  };

  return (
    <div className="space-y-6 animate-fade-in">
      
      {/* Header Controls */}
      <div className="bg-white p-6 rounded-2xl border border-gray-200 shadow-sm flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h2 className="text-xl font-extrabold text-[#1a1a2e]">Consultancy Services Catalog</h2>
          <p className="text-xs text-gray-500 mt-0.5">
            Manage public-facing consultancy offerings, active status, and detailed descriptions.
          </p>
        </div>

        <button
          onClick={() => {
            setForm({ name: '', short_description: '', description: '', is_active: true });
            setShowCreateModal(true);
          }}
          className="bg-[#c9a84c] text-[#1a1a2e] font-extrabold text-xs px-5 py-2.5 rounded-xl hover:bg-[#d4b85c] transition-colors flex items-center space-x-1.5 shadow shrink-0"
        >
          <Plus className="w-4 h-4" />
          <span>Add New Service</span>
        </button>
      </div>

      {/* Services Cards Grid */}
      {loading ? (
        <div className="py-20 text-center text-xs text-gray-500">Loading service catalog...</div>
      ) : services.length === 0 ? (
        <div className="py-12 text-center text-xs text-gray-500 bg-white rounded-2xl border border-gray-200">
          No services defined yet. Click "Add New Service" to create one.
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {services.map((s) => (
            <div
              key={s.id}
              className={`bg-white rounded-2xl p-6 border shadow-sm flex flex-col justify-between space-y-4 ${
                s.is_active ? 'border-gray-200' : 'border-gray-300 opacity-60 bg-gray-50'
              }`}
            >
              <div className="space-y-2">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-mono font-bold text-gray-500">SRV-#{s.id}</span>
                  {s.is_active ? (
                    <span className="px-2.5 py-0.5 text-[10px] font-bold bg-emerald-100 text-emerald-800 rounded-full border border-emerald-200 flex items-center">
                      <CheckCircle className="w-3 h-3 mr-1" /> Active
                    </span>
                  ) : (
                    <span className="px-2.5 py-0.5 text-[10px] font-bold bg-gray-200 text-gray-700 rounded-full flex items-center">
                      <XCircle className="w-3 h-3 mr-1" /> Inactive
                    </span>
                  )}
                </div>

                <h3 className="font-extrabold text-[#1a1a2e] text-lg">{s.name}</h3>
                <p className="text-xs font-semibold text-[#c9a84c]">{s.short_description}</p>
                <p className="text-xs text-gray-600 leading-relaxed line-clamp-3">{s.description}</p>
              </div>

              <div className="pt-4 border-t border-gray-100 flex items-center justify-end space-x-2">
                <button
                  onClick={() => openEditModal(s)}
                  className="bg-[#1a1a2e] text-white hover:bg-[#16213e] px-3.5 py-1.5 rounded-lg text-xs font-bold transition-colors inline-flex items-center space-x-1"
                >
                  <Edit3 className="w-3.5 h-3.5 text-[#c9a84c]" />
                  <span>Edit</span>
                </button>

                {s.is_active && (
                  <button
                    onClick={() => handleDeactivate(s.id)}
                    className="bg-red-50 text-red-600 hover:bg-red-100 px-3.5 py-1.5 rounded-lg text-xs font-bold transition-colors inline-flex items-center space-x-1"
                  >
                    <Trash2 className="w-3.5 h-3.5" />
                    <span>Deactivate</span>
                  </button>
                )}
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Modal: Create Service */}
      {showCreateModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm animate-fade-in">
          <div className="bg-white rounded-2xl max-w-lg w-full p-6 sm:p-8 space-y-6 shadow-2xl">
            <div className="flex items-center justify-between border-b border-gray-100 pb-4">
              <h3 className="text-xl font-bold text-gray-900">Add New Consultancy Service</h3>
              <button onClick={() => setShowCreateModal(false)} className="text-gray-400 hover:text-gray-600">
                <X className="w-6 h-6" />
              </button>
            </div>

            <form onSubmit={handleCreate} className="space-y-4 text-xs">
              <div>
                <label className="block font-bold text-gray-700 uppercase mb-1">Service Title *</label>
                <input
                  type="text"
                  required
                  value={form.name}
                  onChange={(e) => setForm({ ...form, name: e.target.value })}
                  placeholder="e.g. Accounts Management"
                  className="w-full px-4 py-2.5 border border-gray-300 rounded-xl outline-none"
                />
              </div>

              <div>
                <label className="block font-bold text-gray-700 uppercase mb-1">Short Tagline / Summary *</label>
                <input
                  type="text"
                  required
                  value={form.short_description}
                  onChange={(e) => setForm({ ...form, short_description: e.target.value })}
                  placeholder="e.g. Strategic cost auditing and margin optimization"
                  className="w-full px-4 py-2.5 border border-gray-300 rounded-xl outline-none"
                />
              </div>

              <div>
                <label className="block font-bold text-gray-700 uppercase mb-1">Full Description *</label>
                <textarea
                  required
                  rows={4}
                  value={form.description}
                  onChange={(e) => setForm({ ...form, description: e.target.value })}
                  placeholder="Detailed breakdown of deliverables..."
                  className="w-full px-4 py-2.5 border border-gray-300 rounded-xl outline-none"
                />
              </div>

              <div className="flex items-center space-x-2 pt-2">
                <input
                  type="checkbox"
                  id="create_is_active"
                  checked={form.is_active}
                  onChange={(e) => setForm({ ...form, is_active: e.target.checked })}
                  className="w-4 h-4 text-[#c9a84c] rounded focus:ring-[#c9a84c]"
                />
                <label htmlFor="create_is_active" className="font-bold text-gray-700">
                  Active (Visible on public website)
                </label>
              </div>

              <div className="pt-4 flex justify-end space-x-3">
                <button
                  type="button"
                  onClick={() => setShowCreateModal(false)}
                  className="px-5 py-2.5 font-bold text-gray-600 bg-gray-100 rounded-xl"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  disabled={saving}
                  className="px-6 py-2.5 font-bold text-[#1a1a2e] bg-[#c9a84c] rounded-xl hover:bg-[#d4b85c]"
                >
                  {saving ? 'Saving...' : 'Create Service'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Modal: Edit Service */}
      {selectedService && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm animate-fade-in">
          <div className="bg-white rounded-2xl max-w-lg w-full p-6 sm:p-8 space-y-6 shadow-2xl">
            <div className="flex items-center justify-between border-b border-gray-100 pb-4">
              <h3 className="text-xl font-bold text-gray-900">Edit Service #{selectedService.id}</h3>
              <button onClick={() => setSelectedService(null)} className="text-gray-400 hover:text-gray-600">
                <X className="w-6 h-6" />
              </button>
            </div>

            <form onSubmit={handleUpdate} className="space-y-4 text-xs">
              <div>
                <label className="block font-bold text-gray-700 uppercase mb-1">Service Title *</label>
                <input
                  type="text"
                  required
                  value={form.name}
                  onChange={(e) => setForm({ ...form, name: e.target.value })}
                  className="w-full px-4 py-2.5 border border-gray-300 rounded-xl outline-none"
                />
              </div>

              <div>
                <label className="block font-bold text-gray-700 uppercase mb-1">Short Tagline *</label>
                <input
                  type="text"
                  required
                  value={form.short_description}
                  onChange={(e) => setForm({ ...form, short_description: e.target.value })}
                  className="w-full px-4 py-2.5 border border-gray-300 rounded-xl outline-none"
                />
              </div>

              <div>
                <label className="block font-bold text-gray-700 uppercase mb-1">Full Description *</label>
                <textarea
                  required
                  rows={4}
                  value={form.description}
                  onChange={(e) => setForm({ ...form, description: e.target.value })}
                  className="w-full px-4 py-2.5 border border-gray-300 rounded-xl outline-none"
                />
              </div>

              <div className="flex items-center space-x-2 pt-2">
                <input
                  type="checkbox"
                  id="edit_is_active"
                  checked={form.is_active}
                  onChange={(e) => setForm({ ...form, is_active: e.target.checked })}
                  className="w-4 h-4 text-[#c9a84c] rounded focus:ring-[#c9a84c]"
                />
                <label htmlFor="edit_is_active" className="font-bold text-gray-700">
                  Active (Visible on public website)
                </label>
              </div>

              <div className="pt-4 flex justify-end space-x-3">
                <button
                  type="button"
                  onClick={() => setSelectedService(null)}
                  className="px-5 py-2.5 font-bold text-gray-600 bg-gray-100 rounded-xl"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  disabled={saving}
                  className="px-6 py-2.5 font-bold text-[#1a1a2e] bg-[#c9a84c] rounded-xl hover:bg-[#d4b85c]"
                >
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
