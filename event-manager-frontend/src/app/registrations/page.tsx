'use client';

import { useEffect, useState } from 'react';
import { registrationService } from '@/services/registrationService';
import { Registration } from '@/types';

export default function RegistrationsPage() {
  const [registrations, setRegistrations] = useState<Registration[]>([]);
  const [loading, setLoading] = useState(true);
  const [qrCode, setQrCode] = useState('');

  useEffect(() => {
    loadRegistrations();
  }, []);

  const loadRegistrations = async () => {
    try {
      setLoading(true);
      const data = await registrationService.getAll();
      setRegistrations(data);
    } catch (err) {
      console.error('Erro ao carregar inscrições:', err);
    } finally {
      setLoading(false);
    }
  };

  const handleCheckIn = async () => {
    if (!qrCode.trim()) {
      alert('Digite um QR Code');
      return;
    }

    try {
      await registrationService.checkIn(qrCode);
      alert('Check-in realizado com sucesso!');
      setQrCode('');
      loadRegistrations();
    } catch (err) {
      alert('Erro ao realizar check-in');
    }
  };

  const getStatusColor = (status: string) => {
    const colors: Record<string, string> = {
      PENDING: 'bg-yellow-100 text-yellow-800',
      CONFIRMED: 'bg-green-100 text-green-800',
      CHECKED_IN: 'bg-blue-100 text-blue-800',
      CANCELLED: 'bg-red-100 text-red-800',
    };
    return colors[status] || 'bg-gray-100 text-gray-800';
  };

  if (loading) {
    return <div className="text-center py-8">Carregando inscrições...</div>;
  }

  return (
    <div className="space-y-6">
      <h1 className="text-3xl font-bold">Inscrições</h1>

      <div className="bg-white p-6 rounded-lg shadow">
        <h2 className="text-xl font-semibold mb-4">Check-in via QR Code</h2>
        <div className="flex gap-4">
          <input
            type="text"
            placeholder="Digite ou escaneie o QR Code"
            value={qrCode}
            onChange={(e) => setQrCode(e.target.value)}
            className="flex-1 border rounded px-3 py-2"
          />
          <button
            onClick={handleCheckIn}
            className="bg-primary-600 text-white px-6 py-2 rounded hover:bg-primary-700"
          >
            Fazer Check-in
          </button>
        </div>
      </div>

      <div className="bg-white rounded-lg shadow overflow-hidden">
        <table className="min-w-full divide-y divide-gray-200">
          <thead className="bg-gray-50">
            <tr>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">
                Participante
              </th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">
                Evento
              </th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">
                Status
              </th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">
                QR Code
              </th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">
                Certificado
              </th>
            </tr>
          </thead>
          <tbody className="bg-white divide-y divide-gray-200">
            {registrations.map((registration) => (
              <tr key={registration.id}>
                <td className="px-6 py-4">{registration.participant?.name || 'N/A'}</td>
                <td className="px-6 py-4">{registration.event?.name || 'N/A'}</td>
                <td className="px-6 py-4">
                  <span className={`px-2 py-1 rounded text-xs font-semibold ${getStatusColor(registration.status)}`}>
                    {registration.status}
                  </span>
                </td>
                <td className="px-6 py-4 font-mono text-xs">{registration.qrCode?.substring(0, 8) || 'N/A'}</td>
                <td className="px-6 py-4">
                  {registration.certificateIssued ? '✅ Emitido' : '❌ Não emitido'}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {registrations.length === 0 && (
        <div className="text-center py-12 text-gray-500">
          Nenhuma inscrição encontrada
        </div>
      )}
    </div>
  );
}
