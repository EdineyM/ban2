'use client';

import { useEffect, useState } from 'react';
import { useAuth } from '@/contexts/AuthContext';
import { format } from 'date-fns';
import { ptBR } from 'date-fns/locale';
import Link from 'next/link';

interface Lead {
  id: string;
  stand: {
    id: string;
    companyName: string;
    standNumber: string;
  };
  participant: {
    id: string;
    name: string;
    email: string;
    phone: string;
  };
  event: {
    id: string;
    name: string;
  };
  notes?: string;
  status: 'NEW' | 'CONTACTED' | 'QUALIFIED' | 'CONVERTED' | 'LOST';
  capturedAt: string;
}

interface Stand {
  id: string;
  companyName: string;
  standNumber: string;
}

export default function LeadsReportPage() {
  const { user, isOrganizer } = useAuth();
  const [leads, setLeads] = useState<Lead[]>([]);
  const [stands, setStands] = useState<Stand[]>([]);
  const [selectedStand, setSelectedStand] = useState<string>('ALL');
  const [selectedStatus, setSelectedStatus] = useState<string>('ALL');
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!isOrganizer) {
      return;
    }
    loadData();
  }, [isOrganizer]);

  const loadData = async () => {
    try {
      setLoading(true);
      
      // Carregar stands e leads
      const [standsResponse, leadsResponse] = await Promise.all([
        fetch('http://localhost:8080/api/stands'),
        fetch('http://localhost:8080/api/leads')
      ]);

      const standsData = await standsResponse.json();
      const leadsData = await leadsResponse.json();

      setStands(standsData);
      setLeads(leadsData);
    } catch (error) {
      console.error('Erro ao carregar dados:', error);
    } finally {
      setLoading(false);
    }
  };

  const filteredLeads = leads.filter(lead => {
    const matchesStand = selectedStand === 'ALL' || lead.stand.id === selectedStand;
    const matchesStatus = selectedStatus === 'ALL' || lead.status === selectedStatus;
    return matchesStand && matchesStatus;
  });

  const getStatusColor = (status: string) => {
    const colors: Record<string, string> = {
      NEW: 'bg-blue-100 text-blue-800',
      CONTACTED: 'bg-yellow-100 text-yellow-800',
      QUALIFIED: 'bg-purple-100 text-purple-800',
      CONVERTED: 'bg-green-100 text-green-800',
      LOST: 'bg-red-100 text-red-800',
    };
    return colors[status] || 'bg-gray-100 text-gray-800';
  };

  const getStatusLabel = (status: string) => {
    const labels: Record<string, string> = {
      NEW: 'Novo',
      CONTACTED: 'Contatado',
      QUALIFIED: 'Qualificado',
      CONVERTED: 'Convertido',
      LOST: 'Perdido',
    };
    return labels[status] || status;
  };

  const handleUpdateStatus = async (leadId: string, newStatus: string) => {
    try {
      const response = await fetch(`http://localhost:8080/api/leads/${leadId}`, {
        method: 'PUT',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          status: newStatus
        }),
      });

      if (response.ok) {
        loadData(); // Recarregar dados
      } else {
        alert('Erro ao atualizar status');
      }
    } catch (error) {
      console.error('Erro ao atualizar:', error);
      alert('Erro ao conectar com o servidor');
    }
  };

  // Estatísticas
  const stats = {
    total: filteredLeads.length,
    new: filteredLeads.filter(l => l.status === 'NEW').length,
    contacted: filteredLeads.filter(l => l.status === 'CONTACTED').length,
    qualified: filteredLeads.filter(l => l.status === 'QUALIFIED').length,
    converted: filteredLeads.filter(l => l.status === 'CONVERTED').length,
    lost: filteredLeads.filter(l => l.status === 'LOST').length,
  };

  if (!isOrganizer) {
    return (
      <div className="text-center py-12">
        <h2 className="text-2xl font-bold mb-4">Acesso Negado</h2>
        <p className="text-gray-600">Apenas organizadores podem visualizar relatórios de leads.</p>
      </div>
    );
  }

  if (loading) {
    return <div className="text-center py-8">Carregando relatório de leads...</div>;
  }

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-3xl font-bold">Relatório de Leads</h1>
          <p className="text-gray-600 mt-2">Gerencie os leads capturados pelos stands</p>
        </div>
        <Link
          href="/leads/capture"
          className="bg-green-600 text-white px-6 py-3 rounded-lg hover:bg-green-700 transition font-medium"
        >
          📸 Capturar Lead
        </Link>
      </div>

      {/* Estatísticas */}
      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
        <div className="bg-white rounded-lg shadow p-4">
          <div className="text-2xl font-bold text-gray-900">{stats.total}</div>
          <div className="text-sm text-gray-600">Total</div>
        </div>
        <div className="bg-blue-50 rounded-lg shadow p-4">
          <div className="text-2xl font-bold text-blue-900">{stats.new}</div>
          <div className="text-sm text-blue-600">Novos</div>
        </div>
        <div className="bg-yellow-50 rounded-lg shadow p-4">
          <div className="text-2xl font-bold text-yellow-900">{stats.contacted}</div>
          <div className="text-sm text-yellow-600">Contatados</div>
        </div>
        <div className="bg-purple-50 rounded-lg shadow p-4">
          <div className="text-2xl font-bold text-purple-900">{stats.qualified}</div>
          <div className="text-sm text-purple-600">Qualificados</div>
        </div>
        <div className="bg-green-50 rounded-lg shadow p-4">
          <div className="text-2xl font-bold text-green-900">{stats.converted}</div>
          <div className="text-sm text-green-600">Convertidos</div>
        </div>
        <div className="bg-red-50 rounded-lg shadow p-4">
          <div className="text-2xl font-bold text-red-900">{stats.lost}</div>
          <div className="text-sm text-red-600">Perdidos</div>
        </div>
      </div>

      {/* Filtros */}
      <div className="bg-white rounded-lg shadow p-6">
        <h2 className="text-lg font-semibold mb-4">Filtros</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Stand
            </label>
            <select
              value={selectedStand}
              onChange={(e) => setSelectedStand(e.target.value)}
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            >
              <option value="ALL">Todos os Stands</option>
              {stands.map(stand => (
                <option key={stand.id} value={stand.id}>
                  {stand.standNumber} - {stand.companyName}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Status
            </label>
            <select
              value={selectedStatus}
              onChange={(e) => setSelectedStatus(e.target.value)}
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            >
              <option value="ALL">Todos os Status</option>
              <option value="NEW">Novo</option>
              <option value="CONTACTED">Contatado</option>
              <option value="QUALIFIED">Qualificado</option>
              <option value="CONVERTED">Convertido</option>
              <option value="LOST">Perdido</option>
            </select>
          </div>
        </div>
      </div>

      {/* Tabela de Leads */}
      <div className="bg-white rounded-lg shadow overflow-hidden">
        <div className="overflow-x-auto">
          <table className="min-w-full divide-y divide-gray-200">
            <thead className="bg-gray-50">
              <tr>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">
                  Stand
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">
                  Participante
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">
                  Contato
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">
                  Evento
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">
                  Status
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">
                  Capturado em
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">
                  Notas
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">
                  Ações
                </th>
              </tr>
            </thead>
            <tbody className="bg-white divide-y divide-gray-200">
              {filteredLeads.map((lead) => (
                <tr key={lead.id} className="hover:bg-gray-50">
                  <td className="px-6 py-4 whitespace-nowrap">
                    <div className="text-sm font-medium text-gray-900">
                      {lead.stand.standNumber}
                    </div>
                    <div className="text-sm text-gray-500">
                      {lead.stand.companyName}
                    </div>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <div className="text-sm font-medium text-gray-900">
                      {lead.participant.name}
                    </div>
                  </td>
                  <td className="px-6 py-4">
                    <div className="text-sm text-gray-900">{lead.participant.email}</div>
                    <div className="text-sm text-gray-500">{lead.participant.phone}</div>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <div className="text-sm text-gray-900">{lead.event.name}</div>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <span className={`px-2 py-1 rounded text-xs font-semibold ${getStatusColor(lead.status)}`}>
                      {getStatusLabel(lead.status)}
                    </span>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                    {format(new Date(lead.capturedAt), "dd/MM/yyyy HH:mm", { locale: ptBR })}
                  </td>
                  <td className="px-6 py-4">
                    <div className="text-sm text-gray-900 max-w-xs truncate">
                      {lead.notes || '-'}
                    </div>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm">
                    <select
                      value={lead.status}
                      onChange={(e) => handleUpdateStatus(lead.id, e.target.value)}
                      className="border border-gray-300 rounded px-2 py-1 text-xs"
                    >
                      <option value="NEW">Novo</option>
                      <option value="CONTACTED">Contatado</option>
                      <option value="QUALIFIED">Qualificado</option>
                      <option value="CONVERTED">Convertido</option>
                      <option value="LOST">Perdido</option>
                    </select>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {filteredLeads.length === 0 && (
        <div className="text-center py-12 text-gray-500">
          Nenhum lead encontrado com os filtros selecionados
        </div>
      )}
    </div>
  );
}
