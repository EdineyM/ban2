'use client';

import { useEffect, useState } from 'react';
import { format } from 'date-fns';
import { ptBR } from 'date-fns/locale';
import { useAuth } from '@/contexts/AuthContext';
import Link from 'next/link';

interface Stand {
  id: string;
  companyName: string;
  description: string;
  standNumber: string;
  event: {
    id: string;
    name: string;
  };
  contactEmail: string;
  contactPhone: string;
  website?: string;
  category: string;
}

export default function StandsPage() {
  const { user, isOrganizer } = useAuth();
  const [stands, setStands] = useState<Stand[]>([]);
  const [loading, setLoading] = useState(true);
  const [showModal, setShowModal] = useState(false);
  const [editingStand, setEditingStand] = useState<Stand | null>(null);

  useEffect(() => {
    if (!isOrganizer) {
      return;
    }
    loadStands();
  }, [isOrganizer]);

  const loadStands = async () => {
    try {
      const response = await fetch('http://localhost:8080/api/stands');
      const data = await response.json();
      setStands(data);
    } catch (error) {
      console.error('Erro ao carregar stands:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleDelete = async (id: string) => {
    if (!confirm('Deseja realmente excluir este stand?')) return;

    try {
      const response = await fetch(`http://localhost:8080/api/stands/${id}`, {
        method: 'DELETE',
        headers: {
          'User-Role': user?.role || ''
        }
      });

      if (response.ok) {
        loadStands();
      } else {
        alert('Erro ao excluir stand');
      }
    } catch (error) {
      console.error('Erro ao excluir:', error);
      alert('Erro ao conectar com o servidor');
    }
  };

  if (!isOrganizer) {
    return (
      <div className="text-center py-12">
        <h2 className="text-2xl font-bold mb-4">Acesso Negado</h2>
        <p className="text-gray-600">Apenas organizadores e administradores podem acessar esta página.</p>
      </div>
    );
  }

  if (loading) {
    return <div className="text-center py-8">Carregando stands...</div>;
  }

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <h1 className="text-3xl font-bold">Stands</h1>
        <Link
          href="/stands/new"
          className="bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 transition"
        >
          + Novo Stand
        </Link>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {stands.map((stand) => (
          <div key={stand.id} className="bg-white p-6 rounded-lg shadow hover:shadow-lg transition">
            <div className="flex items-start justify-between mb-4">
              <div className="flex-1">
                <div className="flex items-center gap-2 mb-1">
                  <span className="inline-flex items-center px-2 py-1 rounded text-xs font-medium bg-purple-100 text-purple-800">
                    {stand.standNumber}
                  </span>
                  <span className="inline-flex items-center px-2 py-1 rounded text-xs font-medium bg-blue-100 text-blue-800">
                    {stand.category}
                  </span>
                </div>
                <h3 className="text-xl font-semibold text-gray-900">{stand.companyName}</h3>
              </div>
            </div>

            <p className="text-gray-700 mb-4 line-clamp-2">{stand.description}</p>

            <div className="border-t pt-4 space-y-2">
              <div className="flex items-center text-sm">
                <svg className="w-4 h-4 mr-2 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4" />
                </svg>
                <span className="text-gray-600">{stand.event.name}</span>
              </div>

              {stand.contactEmail && (
                <div className="flex items-center text-sm">
                  <svg className="w-4 h-4 mr-2 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                  </svg>
                  <span className="text-gray-600">{stand.contactEmail}</span>
                </div>
              )}

              {stand.contactPhone && (
                <div className="flex items-center text-sm">
                  <svg className="w-4 h-4 mr-2 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
                  </svg>
                  <span className="text-gray-600">{stand.contactPhone}</span>
                </div>
              )}

              {stand.website && (
                <div className="flex items-center text-sm">
                  <svg className="w-4 h-4 mr-2 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 12a9 9 0 01-9 9m9-9a9 9 0 00-9-9m9 9H3m9 9a9 9 0 01-9-9m9 9c1.657 0 3-4.03 3-9s-1.343-9-3-9m0 18c-1.657 0-3-4.03-3-9s1.343-9 3-9m-9 9a9 9 0 019-9" />
                  </svg>
                  <a href={stand.website} target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">
                    {stand.website}
                  </a>
                </div>
              )}
            </div>

            <div className="mt-4 pt-4 border-t flex gap-2">
              <Link
                href={`/stands/${stand.id}/edit`}
                className="flex-1 text-center bg-blue-600 text-white px-3 py-2 rounded hover:bg-blue-700 transition text-sm"
              >
                Editar
              </Link>
              <button
                onClick={() => handleDelete(stand.id)}
                className="flex-1 bg-red-600 text-white px-3 py-2 rounded hover:bg-red-700 transition text-sm"
              >
                Excluir
              </button>
            </div>
          </div>
        ))}
      </div>

      {stands.length === 0 && (
        <div className="text-center py-12 bg-white rounded-lg">
          <svg className="mx-auto h-12 w-12 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4" />
          </svg>
          <h3 className="mt-2 text-sm font-medium text-gray-900">Nenhum stand cadastrado</h3>
          <p className="mt-1 text-sm text-gray-500">Os stands aparecerão aqui quando forem criados.</p>
        </div>
      )}
    </div>
  );
}
