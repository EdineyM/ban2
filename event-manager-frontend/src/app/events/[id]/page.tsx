'use client';

import { useEffect, useState } from 'react';
import { useParams, useRouter } from 'next/navigation';
import Link from 'next/link';
import { format } from 'date-fns';
import { ptBR } from 'date-fns/locale';

interface Event {
  id: string;
  name: string;
  description: string;
  startDate: string;
  endDate: string;
  status: string;
  category?: { name: string };
  location?: { name: string; address: string };
  organizer?: { name: string; email: string };
}

export default function EventDetailPage() {
  const params = useParams();
  const router = useRouter();
  const [event, setEvent] = useState<Event | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchEvent = async () => {
      try {
        const response = await fetch(`http://localhost:8080/api/events/${params.id}`);
        if (response.ok) {
          const data = await response.json();
          setEvent(data);
        } else {
          console.error('Erro ao carregar evento');
        }
      } catch (error) {
        console.error('Erro ao conectar com o servidor:', error);
      } finally {
        setLoading(false);
      }
    };

    if (params.id) {
      fetchEvent();
    }
  }, [params.id]);

  if (loading) {
    return (
      <div className="flex justify-center items-center min-h-screen">
        <div className="text-xl">Carregando...</div>
      </div>
    );
  }

  if (!event) {
    return (
      <div className="flex flex-col items-center justify-center min-h-screen">
        <h2 className="text-2xl font-bold mb-4">Evento não encontrado</h2>
        <Link href="/events" className="text-blue-600 hover:underline">
          Voltar para eventos
        </Link>
      </div>
    );
  }

  return (
    <div className="max-w-4xl mx-auto">
      <div className="mb-6">
        <Link href="/events" className="text-blue-600 hover:underline">
          ← Voltar para eventos
        </Link>
      </div>

      <div className="bg-white rounded-lg shadow-lg p-8">
        <div className="border-b pb-4 mb-6">
          <h1 className="text-3xl font-bold text-gray-900 mb-2">{event.name}</h1>
          <span className={`inline-block px-3 py-1 rounded-full text-sm font-medium ${
            event.status === 'ACTIVE' ? 'bg-green-100 text-green-800' :
            event.status === 'UPCOMING' ? 'bg-blue-100 text-blue-800' :
            event.status === 'COMPLETED' ? 'bg-gray-100 text-gray-800' :
            'bg-red-100 text-red-800'
          }`}>
            {event.status === 'ACTIVE' ? 'Ativo' :
             event.status === 'UPCOMING' ? 'Em breve' :
             event.status === 'COMPLETED' ? 'Concluído' : 'Cancelado'}
          </span>
        </div>

        <div className="space-y-6">
          <div>
            <h2 className="text-lg font-semibold text-gray-700 mb-2">Descrição</h2>
            <p className="text-gray-600">{event.description}</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <h2 className="text-lg font-semibold text-gray-700 mb-2">Período</h2>
              <div className="space-y-1">
                <p className="text-gray-600">
                  <span className="font-medium">Início:</span>{' '}
                  {format(new Date(event.startDate), "dd 'de' MMMM 'de' yyyy 'às' HH:mm", { locale: ptBR })}
                </p>
                <p className="text-gray-600">
                  <span className="font-medium">Término:</span>{' '}
                  {format(new Date(event.endDate), "dd 'de' MMMM 'de' yyyy 'às' HH:mm", { locale: ptBR })}
                </p>
              </div>
            </div>

            {event.category && (
              <div>
                <h2 className="text-lg font-semibold text-gray-700 mb-2">Categoria</h2>
                <p className="text-gray-600">{event.category.name}</p>
              </div>
            )}

            {event.location && (
              <div>
                <h2 className="text-lg font-semibold text-gray-700 mb-2">Local</h2>
                <p className="text-gray-600 font-medium">{event.location.name}</p>
                <p className="text-gray-500 text-sm">{event.location.address}</p>
              </div>
            )}

            {event.organizer && (
              <div>
                <h2 className="text-lg font-semibold text-gray-700 mb-2">Organizador</h2>
                <p className="text-gray-600 font-medium">{event.organizer.name}</p>
                <p className="text-gray-500 text-sm">{event.organizer.email}</p>
              </div>
            )}
          </div>
        </div>

        <div className="mt-8 flex space-x-4">
          <Link
            href={`/events/${event.id}/edit`}
            className="px-6 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition"
          >
            Editar Evento
          </Link>
          <button
            onClick={async () => {
              if (confirm('Deseja realmente excluir este evento?')) {
                try {
                  const response = await fetch(`http://localhost:8080/api/events/${event.id}`, {
                    method: 'DELETE'
                  });
                  if (response.ok) {
                    router.push('/events');
                  } else {
                    alert('Erro ao excluir evento');
                  }
                } catch (error) {
                  alert('Erro ao conectar com o servidor');
                }
              }
            }}
            className="px-6 py-2 bg-red-600 text-white rounded-lg hover:bg-red-700 transition"
          >
            Excluir Evento
          </button>
        </div>
      </div>
    </div>
  );
}
