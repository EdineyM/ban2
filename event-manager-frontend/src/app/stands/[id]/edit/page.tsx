'use client';

import { useState, useEffect } from 'react';
import { useParams, useRouter } from 'next/navigation';
import Link from 'next/link';
import { useAuth } from '@/contexts/AuthContext';

interface Event {
  id: string;
  name: string;
}

interface Stand {
  id: string;
  companyName: string;
  description: string;
  standNumber: string;
  contactEmail: string;
  contactPhone: string;
  website?: string;
  category: string;
  event: {
    id: string;
    name: string;
  };
}

export default function EditStandPage() {
  const params = useParams();
  const router = useRouter();
  const { user, isOrganizer } = useAuth();
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [events, setEvents] = useState<Event[]>([]);
  const [formData, setFormData] = useState({
    companyName: '',
    description: '',
    standNumber: '',
    contactEmail: '',
    contactPhone: '',
    website: '',
    category: '',
    eventId: ''
  });
  const [error, setError] = useState('');

  useEffect(() => {
    if (!isOrganizer) {
      router.push('/');
      return;
    }

    const loadData = async () => {
      try {
        setLoading(true);
        
        // Carregar stand
        const standResponse = await fetch(`http://localhost:8080/api/stands/${params.id}`);
        if (!standResponse.ok) {
          throw new Error('Stand não encontrado');
        }
        const stand: Stand = await standResponse.json();
        
        // Carregar eventos
        const eventsResponse = await fetch('http://localhost:8080/api/events');
        const eventsData = await eventsResponse.json();
        setEvents(eventsData);

        // Preencher formulário
        setFormData({
          companyName: stand.companyName,
          description: stand.description,
          standNumber: stand.standNumber,
          contactEmail: stand.contactEmail,
          contactPhone: stand.contactPhone,
          website: stand.website || '',
          category: stand.category,
          eventId: stand.event.id
        });
      } catch (err) {
        console.error('Erro ao carregar dados:', err);
        setError('Erro ao carregar stand');
      } finally {
        setLoading(false);
      }
    };

    if (params.id) {
      loadData();
    }
  }, [params.id, isOrganizer, router]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setSaving(true);

    try {
      const response = await fetch(`http://localhost:8080/api/stands/${params.id}`, {
        method: 'PUT',
        headers: {
          'Content-Type': 'application/json',
          'User-Role': user?.role || ''
        },
        body: JSON.stringify({
          companyName: formData.companyName,
          description: formData.description,
          standNumber: formData.standNumber,
          contactEmail: formData.contactEmail,
          contactPhone: formData.contactPhone,
          website: formData.website || undefined,
          category: formData.category,
          event: { id: formData.eventId }
        }),
      });

      if (response.ok) {
        router.push('/stands');
      } else {
        const errorText = await response.text();
        setError(errorText || 'Erro ao atualizar stand');
      }
    } catch (err) {
      setError('Erro ao conectar com o servidor');
      console.error(err);
    } finally {
      setSaving(false);
    }
  };

  if (!isOrganizer) {
    return null;
  }

  if (loading) {
    return (
      <div className="flex justify-center items-center min-h-screen">
        <div className="text-xl">Carregando...</div>
      </div>
    );
  }

  return (
    <div className="max-w-2xl mx-auto">
      <div className="mb-6">
        <Link href="/stands" className="text-blue-600 hover:underline">
          ← Voltar para stands
        </Link>
      </div>

      <div className="bg-white rounded-lg shadow-lg p-8">
        <h1 className="text-3xl font-bold text-gray-900 mb-6">Editar Stand</h1>

        <form onSubmit={handleSubmit} className="space-y-6">
          {error && (
            <div className="bg-red-50 border border-red-200 text-red-700 px-4 py-3 rounded-lg">
              {error}
            </div>
          )}

          <div>
            <label htmlFor="companyName" className="block text-sm font-medium text-gray-700 mb-2">
              Nome da Empresa *
            </label>
            <input
              type="text"
              id="companyName"
              value={formData.companyName}
              onChange={(e) => setFormData({ ...formData, companyName: e.target.value })}
              required
              className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <label htmlFor="standNumber" className="block text-sm font-medium text-gray-700 mb-2">
                Número do Stand *
              </label>
              <input
                type="text"
                id="standNumber"
                value={formData.standNumber}
                onChange={(e) => setFormData({ ...formData, standNumber: e.target.value })}
                required
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              />
            </div>

            <div>
              <label htmlFor="category" className="block text-sm font-medium text-gray-700 mb-2">
                Categoria *
              </label>
              <input
                type="text"
                id="category"
                value={formData.category}
                onChange={(e) => setFormData({ ...formData, category: e.target.value })}
                required
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              />
            </div>
          </div>

          <div>
            <label htmlFor="description" className="block text-sm font-medium text-gray-700 mb-2">
              Descrição *
            </label>
            <textarea
              id="description"
              value={formData.description}
              onChange={(e) => setFormData({ ...formData, description: e.target.value })}
              required
              rows={4}
              className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            />
          </div>

          <div>
            <label htmlFor="eventId" className="block text-sm font-medium text-gray-700 mb-2">
              Evento *
            </label>
            <select
              id="eventId"
              value={formData.eventId}
              onChange={(e) => setFormData({ ...formData, eventId: e.target.value })}
              required
              className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            >
              <option value="">Selecione um evento</option>
              {events.map(event => (
                <option key={event.id} value={event.id}>{event.name}</option>
              ))}
            </select>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <label htmlFor="contactEmail" className="block text-sm font-medium text-gray-700 mb-2">
                Email de Contato *
              </label>
              <input
                type="email"
                id="contactEmail"
                value={formData.contactEmail}
                onChange={(e) => setFormData({ ...formData, contactEmail: e.target.value })}
                required
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              />
            </div>

            <div>
              <label htmlFor="contactPhone" className="block text-sm font-medium text-gray-700 mb-2">
                Telefone de Contato *
              </label>
              <input
                type="tel"
                id="contactPhone"
                value={formData.contactPhone}
                onChange={(e) => setFormData({ ...formData, contactPhone: e.target.value })}
                required
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              />
            </div>
          </div>

          <div>
            <label htmlFor="website" className="block text-sm font-medium text-gray-700 mb-2">
              Website
            </label>
            <input
              type="url"
              id="website"
              value={formData.website}
              onChange={(e) => setFormData({ ...formData, website: e.target.value })}
              className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            />
          </div>

          <div className="flex space-x-4">
            <button
              type="submit"
              disabled={saving}
              className="flex-1 bg-blue-600 text-white py-3 rounded-lg font-medium hover:bg-blue-700 transition disabled:bg-blue-400"
            >
              {saving ? 'Salvando...' : 'Salvar Alterações'}
            </button>
            <Link
              href="/stands"
              className="flex-1 bg-gray-200 text-gray-700 py-3 rounded-lg font-medium hover:bg-gray-300 transition text-center"
            >
              Cancelar
            </Link>
          </div>
        </form>
      </div>
    </div>
  );
}
