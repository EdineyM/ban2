'use client';

import { useState, useEffect } from 'react';
import { useAuth } from '@/contexts/AuthContext';

interface Stand {
  id: string;
  companyName: string;
  standNumber: string;
}

export default function CaptureLeadPage() {
  const { user, isOrganizer } = useAuth();
  const [stands, setStands] = useState<Stand[]>([]);
  const [selectedStand, setSelectedStand] = useState('');
  const [qrCode, setQrCode] = useState('');
  const [notes, setNotes] = useState('');
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState<{ type: 'success' | 'error'; text: string } | null>(null);

  useEffect(() => {
    if (!isOrganizer) return;

    fetch('http://localhost:8080/stands')
      .then(r => r.json())
      .then(data => setStands(data))
      .catch(err => console.error('Erro ao carregar stands:', err));
  }, [isOrganizer]);

  const handleCapture = async (e: React.FormEvent) => {
    e.preventDefault();
    setMessage(null);
    setLoading(true);

    try {
      const response = await fetch('http://localhost:8080/leads/capture', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          standId: selectedStand,
          qrCode: qrCode,
          notes: notes || undefined
        }),
      });

      if (response.ok) {
        setMessage({ type: 'success', text: 'Lead capturado com sucesso!' });
        setQrCode('');
        setNotes('');
      } else {
        const errorText = await response.text();
        setMessage({ type: 'error', text: errorText || 'Erro ao capturar lead' });
      }
    } catch (err) {
      setMessage({ type: 'error', text: 'Erro ao conectar com o servidor' });
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  if (!isOrganizer) {
    return (
      <div className="text-center py-12">
        <h2 className="text-2xl font-bold mb-4">Acesso Negado</h2>
        <p className="text-gray-600">Apenas organizadores podem capturar leads.</p>
      </div>
    );
  }

  return (
    <div className="max-w-2xl mx-auto">
      <div className="bg-white rounded-lg shadow-lg p-8">
        <div className="text-center mb-8">
          <svg className="mx-auto h-16 w-16 text-blue-600 mb-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v1m6 11h2m-6 0h-2v4m0-11v3m0 0h.01M12 12h4.01M16 20h4M4 12h4m12 0h.01M5 8h2a1 1 0 001-1V5a1 1 0 00-1-1H5a1 1 0 00-1 1v2a1 1 0 001 1zm12 0h2a1 1 0 001-1V5a1 1 0 00-1-1h-2a1 1 0 00-1 1v2a1 1 0 001 1zM5 20h2a1 1 0 001-1v-2a1 1 0 00-1-1H5a1 1 0 00-1 1v2a1 1 0 001 1z" />
          </svg>
          <h1 className="text-3xl font-bold text-gray-900">Capturar Lead</h1>
          <p className="text-gray-600 mt-2">Escaneie o QR Code do participante</p>
        </div>

        {message && (
          <div className={`mb-6 px-4 py-3 rounded-lg ${
            message.type === 'success' 
              ? 'bg-green-50 border border-green-200 text-green-700' 
              : 'bg-red-50 border border-red-200 text-red-700'
          }`}>
            {message.text}
          </div>
        )}

        <form onSubmit={handleCapture} className="space-y-6">
          <div>
            <label htmlFor="standId" className="block text-sm font-medium text-gray-700 mb-2">
              Stand *
            </label>
            <select
              id="standId"
              value={selectedStand}
              onChange={(e) => setSelectedStand(e.target.value)}
              required
              className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent text-lg"
            >
              <option value="">Selecione um stand</option>
              {stands.map(stand => (
                <option key={stand.id} value={stand.id}>
                  {stand.standNumber} - {stand.companyName}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label htmlFor="qrCode" className="block text-sm font-medium text-gray-700 mb-2">
              QR Code do Participante *
            </label>
            <input
              type="text"
              id="qrCode"
              value={qrCode}
              onChange={(e) => setQrCode(e.target.value)}
              required
              autoFocus
              className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent text-lg font-mono"
              placeholder="Escaneie ou digite o código"
            />
            <p className="text-sm text-gray-500 mt-1">
              Use um scanner de QR Code ou digite o código manualmente
            </p>
          </div>

          <div>
            <label htmlFor="notes" className="block text-sm font-medium text-gray-700 mb-2">
              Observações (opcional)
            </label>
            <textarea
              id="notes"
              value={notes}
              onChange={(e) => setNotes(e.target.value)}
              rows={4}
              className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              placeholder="Adicione observações sobre o lead..."
            />
          </div>

          <button
            type="submit"
            disabled={loading}
            className="w-full bg-blue-600 text-white py-4 rounded-lg font-medium text-lg hover:bg-blue-700 transition disabled:bg-blue-400"
          >
            {loading ? 'Capturando...' : '📸 Capturar Lead'}
          </button>
        </form>

        <div className="mt-8 p-4 bg-blue-50 rounded-lg">
          <h3 className="font-semibold text-blue-900 mb-2">💡 Dica:</h3>
          <p className="text-sm text-blue-700">
            Após capturar o lead, ele aparecerá automaticamente no relatório de leads. 
            Você poderá atualizar o status e adicionar mais informações posteriormente.
          </p>
        </div>
      </div>
    </div>
  );
}
