'use client';

import { useEffect, useState } from 'react';
import { format } from 'date-fns';
import { ptBR } from 'date-fns/locale';
import { useAuth } from '@/contexts/AuthContext';

interface Evaluation {
  id: string;
  event: {
    id: string;
    name: string;
  };
  participant: {
    id: string;
    name: string;
  };
  rating: number;
  comment?: string;
  evaluatedAt?: string;
}

interface Event {
  id: string;
  name: string;
}

function EvaluationModal({ onClose }: { onClose: () => void }) {
  const { user } = useAuth();
  const [events, setEvents] = useState<Event[]>([]);
  const [formData, setFormData] = useState({
    eventId: '',
    rating: 5,
    comment: ''
  });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  useEffect(() => {
    fetch('http://localhost:8080/api/events')
      .then(r => r.json())
      .then(data => setEvents(data))
      .catch(err => console.error('Erro ao carregar eventos:', err));
  }, []);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setLoading(true);

    try {
      const response = await fetch('http://localhost:8080/api/evaluations', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          event: { id: formData.eventId },
          participant: { id: user?.id },
          rating: formData.rating,
          comment: formData.comment || undefined
        }),
      });

      if (response.ok) {
        onClose();
      } else {
        const errorText = await response.text();
        setError(errorText || 'Erro ao criar avaliação');
      }
    } catch (err) {
      setError('Erro ao conectar com o servidor');
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
      <div className="bg-white rounded-lg shadow-xl max-w-md w-full p-6">
        <h2 className="text-2xl font-bold mb-4">Nova Avaliação</h2>

        <form onSubmit={handleSubmit} className="space-y-4">
          {error && (
            <div className="bg-red-50 border border-red-200 text-red-700 px-4 py-3 rounded-lg text-sm">
              {error}
            </div>
          )}

          <div>
            <label htmlFor="eventId" className="block text-sm font-medium text-gray-700 mb-2">
              Evento *
            </label>
            <select
              id="eventId"
              value={formData.eventId}
              onChange={(e) => setFormData({ ...formData, eventId: e.target.value })}
              required
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            >
              <option value="">Selecione um evento</option>
              {events.map(event => (
                <option key={event.id} value={event.id}>{event.name}</option>
              ))}
            </select>
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Avaliação *
            </label>
            <div className="flex items-center gap-2">
              {[1, 2, 3, 4, 5].map((star) => (
                <button
                  key={star}
                  type="button"
                  onClick={() => setFormData({ ...formData, rating: star })}
                  className="focus:outline-none"
                >
                  <svg
                    className={`w-10 h-10 ${star <= formData.rating ? 'text-yellow-400' : 'text-gray-300'} hover:scale-110 transition`}
                    fill="currentColor"
                    viewBox="0 0 20 20"
                  >
                    <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                  </svg>
                </button>
              ))}
              <span className="ml-2 text-lg font-semibold text-gray-700">{formData.rating}/5</span>
            </div>
          </div>

          <div>
            <label htmlFor="comment" className="block text-sm font-medium text-gray-700 mb-2">
              Comentário (opcional)
            </label>
            <textarea
              id="comment"
              value={formData.comment}
              onChange={(e) => setFormData({ ...formData, comment: e.target.value })}
              rows={4}
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              placeholder="Compartilhe sua experiência..."
            />
          </div>

          <div className="flex gap-3 pt-4">
            <button
              type="submit"
              disabled={loading}
              className="flex-1 bg-blue-600 text-white py-2 rounded-lg font-medium hover:bg-blue-700 transition disabled:bg-blue-400"
            >
              {loading ? 'Enviando...' : 'Enviar Avaliação'}
            </button>
            <button
              type="button"
              onClick={onClose}
              className="flex-1 bg-gray-200 text-gray-700 py-2 rounded-lg font-medium hover:bg-gray-300 transition"
            >
              Cancelar
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}

export default function EvaluationsPage() {
  const [evaluations, setEvaluations] = useState<Evaluation[]>([]);
  const [loading, setLoading] = useState(true);
  const [filter, setFilter] = useState<'all' | 'excellent' | 'good' | 'bad'>('all');
  const [showModal, setShowModal] = useState(false);

  useEffect(() => {
    loadEvaluations();
  }, []);

  const loadEvaluations = async () => {
    try {
      const response = await fetch('http://localhost:8080/api/evaluations');
      const data = await response.json();
      setEvaluations(data);
    } catch (error) {
      console.error('Erro ao carregar avaliações:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleDelete = async (id: string) => {
    if (!confirm('Deseja realmente excluir esta avaliação?')) return;

    try {
      const response = await fetch(`http://localhost:8080/api/evaluations/${id}`, {
        method: 'DELETE'
      });

      if (response.ok) {
        loadEvaluations();
      } else {
        alert('Erro ao excluir avaliação');
      }
    } catch (error) {
      console.error('Erro ao excluir:', error);
      alert('Erro ao conectar com o servidor');
    }
  };

  const getRatingColor = (rating: number) => {
    if (rating >= 4) return 'text-green-600';
    if (rating >= 3) return 'text-yellow-600';
    return 'text-red-600';
  };

  const getRatingLabel = (rating: number) => {
    if (rating === 5) return 'Excelente';
    if (rating === 4) return 'Muito Bom';
    if (rating === 3) return 'Bom';
    if (rating === 2) return 'Regular';
    return 'Ruim';
  };

  const filteredEvaluations = evaluations.filter(evaluation => {
    if (filter === 'excellent') return evaluation.rating === 5;
    if (filter === 'good') return evaluation.rating >= 3 && evaluation.rating < 5;
    if (filter === 'bad') return evaluation.rating < 3;
    return true;
  });

  const averageRating = evaluations.length > 0
    ? (evaluations.reduce((sum, e) => sum + e.rating, 0) / evaluations.length).toFixed(1)
    : '0.0';

  if (loading) {
    return <div className="text-center py-8">Carregando avaliações...</div>;
  }

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <h1 className="text-3xl font-bold">Avaliações</h1>
        <button
          onClick={() => setShowModal(true)}
          className="bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 transition"
        >
          + Nova Avaliação
        </button>
      </div>

      {showModal && <EvaluationModal onClose={() => { setShowModal(false); loadEvaluations(); }} />}

      {/* Estatísticas */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <div className="bg-white p-6 rounded-lg shadow">
          <div className="text-sm font-medium text-gray-500 uppercase">Total</div>
          <div className="mt-2 text-3xl font-semibold text-gray-900">{evaluations.length}</div>
        </div>
        <div className="bg-white p-6 rounded-lg shadow">
          <div className="text-sm font-medium text-gray-500 uppercase">Média Geral</div>
          <div className="mt-2 flex items-baseline">
            <span className="text-3xl font-semibold text-yellow-600">{averageRating}</span>
            <span className="ml-2 text-gray-500">/5.0</span>
          </div>
        </div>
        <div className="bg-white p-6 rounded-lg shadow">
          <div className="text-sm font-medium text-gray-500 uppercase">Excelentes</div>
          <div className="mt-2 text-3xl font-semibold text-green-600">
            {evaluations.filter(e => e.rating === 5).length}
          </div>
        </div>
        <div className="bg-white p-6 rounded-lg shadow">
          <div className="text-sm font-medium text-gray-500 uppercase">Negativas</div>
          <div className="mt-2 text-3xl font-semibold text-red-600">
            {evaluations.filter(e => e.rating < 3).length}
          </div>
        </div>
      </div>

      {/* Filtros */}
      <div className="flex gap-2">
        <button
          onClick={() => setFilter('all')}
          className={`px-4 py-2 rounded-lg ${filter === 'all' ? 'bg-blue-600 text-white' : 'bg-gray-200 text-gray-700'}`}
        >
          Todas ({evaluations.length})
        </button>
        <button
          onClick={() => setFilter('excellent')}
          className={`px-4 py-2 rounded-lg ${filter === 'excellent' ? 'bg-green-600 text-white' : 'bg-gray-200 text-gray-700'}`}
        >
          Excelentes ({evaluations.filter(e => e.rating === 5).length})
        </button>
        <button
          onClick={() => setFilter('good')}
          className={`px-4 py-2 rounded-lg ${filter === 'good' ? 'bg-yellow-600 text-white' : 'bg-gray-200 text-gray-700'}`}
        >
          Boas ({evaluations.filter(e => e.rating >= 3 && e.rating < 5).length})
        </button>
        <button
          onClick={() => setFilter('bad')}
          className={`px-4 py-2 rounded-lg ${filter === 'bad' ? 'bg-red-600 text-white' : 'bg-gray-200 text-gray-700'}`}
        >
          Negativas ({evaluations.filter(e => e.rating < 3).length})
        </button>
      </div>

      {/* Lista de Avaliações */}
      <div className="space-y-4">
        {filteredEvaluations.map((evaluation) => (
          <div key={evaluation.id} className="bg-white p-6 rounded-lg shadow hover:shadow-lg transition">
            <div className="flex justify-between items-start mb-3">
              <div>
                <h3 className="text-lg font-semibold text-gray-900">{evaluation.event.name}</h3>
                <p className="text-sm text-gray-600">Por: {evaluation.participant.name}</p>
              </div>
              <div className="text-right">
                <div className={`text-2xl font-bold ${getRatingColor(evaluation.rating)}`}>
                  {evaluation.rating}/5
                </div>
                <div className="flex items-center mt-1">
                  {[...Array(5)].map((_, i) => (
                    <svg
                      key={i}
                      className={`w-5 h-5 ${i < evaluation.rating ? 'text-yellow-400' : 'text-gray-300'}`}
                      fill="currentColor"
                      viewBox="0 0 20 20"
                    >
                      <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                    </svg>
                  ))}
                </div>
                <p className="text-xs text-gray-500 mt-1">{getRatingLabel(evaluation.rating)}</p>
              </div>
            </div>

            {evaluation.comment && (
              <div className="mt-3 p-4 bg-gray-50 rounded-lg">
                <p className="text-gray-700 italic">"{evaluation.comment}"</p>
              </div>
            )}

            <div className="mt-3 flex items-center justify-between">
              <div className="text-xs text-gray-500">
                {evaluation.evaluatedAt ? (
                  <>Avaliado em: {format(new Date(evaluation.evaluatedAt), "dd 'de' MMMM 'de' yyyy 'às' HH:mm", { locale: ptBR })}</>
                ) : (
                  <>Avaliação recente</>
                )}
              </div>
              <button
                onClick={() => handleDelete(evaluation.id)}
                className="text-red-600 hover:text-red-800 text-sm font-medium"
              >
                Excluir
              </button>
            </div>
          </div>
        ))}
      </div>

      {filteredEvaluations.length === 0 && (
        <div className="text-center py-12 bg-white rounded-lg">
          <svg className="mx-auto h-12 w-12 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M11.049 2.927c.3-.921 1.603-.921 1.902 0l1.519 4.674a1 1 0 00.95.69h4.915c.969 0 1.371 1.24.588 1.81l-3.976 2.888a1 1 0 00-.363 1.118l1.518 4.674c.3.922-.755 1.688-1.538 1.118l-3.976-2.888a1 1 0 00-1.176 0l-3.976 2.888c-.783.57-1.838-.197-1.538-1.118l1.518-4.674a1 1 0 00-.363-1.118l-3.976-2.888c-.784-.57-.38-1.81.588-1.81h4.914a1 1 0 00.951-.69l1.519-4.674z" />
          </svg>
          <h3 className="mt-2 text-sm font-medium text-gray-900">Nenhuma avaliação encontrada</h3>
          <p className="mt-1 text-sm text-gray-500">
            {filter !== 'all' ? 'Tente outro filtro.' : 'As avaliações aparecerão aqui quando forem criadas.'}
          </p>
        </div>
      )}
    </div>
  );
}
