'use client';

import { useEffect, useState } from 'react';
import { eventService } from '@/services/eventService';
import { Event } from '@/types';
import Link from 'next/link';
import { format } from 'date-fns';

export default function EventsPage() {
  const [events, setEvents] = useState<Event[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    loadEvents();
  }, []);

  const loadEvents = async () => {
    try {
      setLoading(true);
      const data = await eventService.getAll();
      setEvents(data);
      setError(null);
    } catch (err) {
      setError('Erro ao carregar eventos');
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const handleDelete = async (id: string) => {
    if (confirm('Tem certeza que deseja excluir este evento?')) {
      try {
        await eventService.delete(id);
        loadEvents();
      } catch (err) {
        alert('Erro ao excluir evento');
      }
    }
  };

  if (loading) {
    return <div className="text-center py-8">Carregando eventos...</div>;
  }

  if (error) {
    return <div className="text-center py-8 text-red-600">{error}</div>;
  }

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <h1 className="text-3xl font-bold">Eventos</h1>
        <Link
          href="/events/new"
          className="bg-primary-600 text-white px-4 py-2 rounded hover:bg-primary-700"
        >
          Novo Evento
        </Link>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {events.map((event) => (
          <div key={event.id} className="bg-white rounded-lg shadow p-6">
            <h2 className="text-xl font-semibold mb-2">{event.name}</h2>
            <p className="text-gray-600 mb-4 line-clamp-2">{event.description}</p>
            
            <div className="space-y-2 text-sm text-gray-500 mb-4">
              <p>📅 {format(new Date(event.startDate), 'dd/MM/yyyy HH:mm')}</p>
              <p>📍 {event.location.name}</p>
              <p>🏷️ {event.category.name}</p>
              <p className="font-semibold">Status: {event.status}</p>
            </div>

            <div className="flex gap-2">
              <Link
                href={`/events/${event.id}`}
                className="flex-1 text-center bg-blue-500 text-white px-3 py-2 rounded hover:bg-blue-600"
              >
                Ver Detalhes
              </Link>
              <button
                onClick={() => event.id && handleDelete(event.id)}
                className="px-3 py-2 bg-red-500 text-white rounded hover:bg-red-600"
              >
                Excluir
              </button>
            </div>
          </div>
        ))}
      </div>

      {events.length === 0 && (
        <div className="text-center py-12 text-gray-500">
          Nenhum evento cadastrado
        </div>
      )}
    </div>
  );
}
