'use client';

import { useState } from 'react';
import { reportService, EventReportDTO, ParticipantReportDTO, PopularEventDTO, OrganizerReportDTO } from '@/services/reportService';
import { format } from 'date-fns';

export default function ReportsPage() {
  const [activeReport, setActiveReport] = useState<string>('events-period');
  const [loading, setLoading] = useState(false);

  // State para Relatório 1
  const [eventsReport, setEventsReport] = useState<EventReportDTO[]>([]);
  const [startDate, setStartDate] = useState('');
  const [endDate, setEndDate] = useState('');

  // State para Relatório 2
  const [participantsReport, setParticipantsReport] = useState<ParticipantReportDTO[]>([]);
  const [eventId, setEventId] = useState('');

  // State para Relatório 3
  const [popularEvents, setPopularEvents] = useState<PopularEventDTO[]>([]);

  // State para Relatório 4
  const [organizersReport, setOrganizersReport] = useState<OrganizerReportDTO[]>([]);

  const loadEventsByPeriod = async () => {
    try {
      setLoading(true);
      const data = await reportService.getEventsByPeriod(startDate, endDate);
      setEventsReport(data);
    } catch (err) {
      alert('Erro ao carregar relatório');
    } finally {
      setLoading(false);
    }
  };

  const loadParticipantsByEvent = async () => {
    try {
      setLoading(true);
      const data = await reportService.getParticipantsByEvent(eventId);
      setParticipantsReport(data);
    } catch (err) {
      alert('Erro ao carregar relatório');
    } finally {
      setLoading(false);
    }
  };

  const loadPopularEvents = async () => {
    try {
      setLoading(true);
      const data = await reportService.getMostPopularEvents(10);
      setPopularEvents(data);
    } catch (err) {
      alert('Erro ao carregar relatório');
    } finally {
      setLoading(false);
    }
  };

  const loadOrganizersReport = async () => {
    try {
      setLoading(true);
      const data = await reportService.getOrganizerReport();
      setOrganizersReport(data);
    } catch (err) {
      alert('Erro ao carregar relatório');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="space-y-6">
      <h1 className="text-3xl font-bold">Relatórios</h1>

      <div className="flex gap-2 mb-6">
        <button
          onClick={() => setActiveReport('events-period')}
          className={`px-4 py-2 rounded ${
            activeReport === 'events-period'
              ? 'bg-primary-600 text-white'
              : 'bg-gray-200 hover:bg-gray-300'
          }`}
        >
          Eventos por Período
        </button>
        <button
          onClick={() => setActiveReport('participants')}
          className={`px-4 py-2 rounded ${
            activeReport === 'participants'
              ? 'bg-primary-600 text-white'
              : 'bg-gray-200 hover:bg-gray-300'
          }`}
        >
          Participantes por Evento
        </button>
        <button
          onClick={() => setActiveReport('popular')}
          className={`px-4 py-2 rounded ${
            activeReport === 'popular'
              ? 'bg-primary-600 text-white'
              : 'bg-gray-200 hover:bg-gray-300'
          }`}
        >
          Eventos Populares
        </button>
        <button
          onClick={() => setActiveReport('organizers')}
          className={`px-4 py-2 rounded ${
            activeReport === 'organizers'
              ? 'bg-primary-600 text-white'
              : 'bg-gray-200 hover:bg-gray-300'
          }`}
        >
          Organizadores
        </button>
      </div>

      {/* Relatório 1: Eventos por Período */}
      {activeReport === 'events-period' && (
        <div className="bg-white p-6 rounded-lg shadow">
          <h2 className="text-2xl font-semibold mb-4">Eventos por Período e Categoria</h2>
          <div className="flex gap-4 mb-4">
            <input
              type="datetime-local"
              value={startDate}
              onChange={(e) => setStartDate(e.target.value)}
              className="border rounded px-3 py-2"
            />
            <input
              type="datetime-local"
              value={endDate}
              onChange={(e) => setEndDate(e.target.value)}
              className="border rounded px-3 py-2"
            />
            <button
              onClick={loadEventsByPeriod}
              disabled={loading}
              className="bg-primary-600 text-white px-4 py-2 rounded hover:bg-primary-700"
            >
              Gerar Relatório
            </button>
          </div>

          {eventsReport.length > 0 && (
            <table className="min-w-full divide-y divide-gray-200">
              <thead className="bg-gray-50">
                <tr>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Evento</th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Categoria</th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Data</th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Inscritos</th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Check-ins</th>
                </tr>
              </thead>
              <tbody className="bg-white divide-y divide-gray-200">
                {eventsReport.map((event) => (
                  <tr key={event.eventId}>
                    <td className="px-6 py-4">{event.eventName}</td>
                    <td className="px-6 py-4">{event.categoryName}</td>
                    <td className="px-6 py-4">{format(new Date(event.startDate), 'dd/MM/yyyy')}</td>
                    <td className="px-6 py-4">{event.totalRegistrations}</td>
                    <td className="px-6 py-4">{event.checkedInCount}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          )}
        </div>
      )}

      {/* Relatório 2: Participantes por Evento */}
      {activeReport === 'participants' && (
        <div className="bg-white p-6 rounded-lg shadow">
          <h2 className="text-2xl font-semibold mb-4">Participantes por Evento</h2>
          <div className="flex gap-4 mb-4">
            <input
              type="text"
              placeholder="ID do Evento"
              value={eventId}
              onChange={(e) => setEventId(e.target.value)}
              className="border rounded px-3 py-2 flex-1"
            />
            <button
              onClick={loadParticipantsByEvent}
              disabled={loading}
              className="bg-primary-600 text-white px-4 py-2 rounded hover:bg-primary-700"
            >
              Gerar Relatório
            </button>
          </div>

          {participantsReport.length > 0 && (
            <table className="min-w-full divide-y divide-gray-200">
              <thead className="bg-gray-50">
                <tr>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Nome</th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Email</th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Telefone</th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Status</th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Certificado</th>
                </tr>
              </thead>
              <tbody className="bg-white divide-y divide-gray-200">
                {participantsReport.map((participant) => (
                  <tr key={participant.participantId}>
                    <td className="px-6 py-4">{participant.participantName}</td>
                    <td className="px-6 py-4">{participant.participantEmail}</td>
                    <td className="px-6 py-4">{participant.participantPhone}</td>
                    <td className="px-6 py-4">{participant.registrationStatus}</td>
                    <td className="px-6 py-4">{participant.certificateIssued ? '✅' : '❌'}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          )}
        </div>
      )}

      {/* Relatório 3: Eventos Populares */}
      {activeReport === 'popular' && (
        <div className="bg-white p-6 rounded-lg shadow">
          <h2 className="text-2xl font-semibold mb-4">Eventos Mais Populares</h2>
          <button
            onClick={loadPopularEvents}
            disabled={loading}
            className="bg-primary-600 text-white px-4 py-2 rounded hover:bg-primary-700 mb-4"
          >
            Gerar Relatório
          </button>

          {popularEvents.length > 0 && (
            <table className="min-w-full divide-y divide-gray-200">
              <thead className="bg-gray-50">
                <tr>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Ranking</th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Evento</th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Categoria</th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Inscrições</th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Avaliação</th>
                </tr>
              </thead>
              <tbody className="bg-white divide-y divide-gray-200">
                {popularEvents.map((event, index) => (
                  <tr key={event.eventId}>
                    <td className="px-6 py-4 font-bold">#{index + 1}</td>
                    <td className="px-6 py-4">{event.eventName}</td>
                    <td className="px-6 py-4">{event.categoryName}</td>
                    <td className="px-6 py-4">{event.registrationCount}</td>
                    <td className="px-6 py-4">⭐ {event.averageRating.toFixed(1)}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          )}
        </div>
      )}

      {/* Relatório 4: Organizadores */}
      {activeReport === 'organizers' && (
        <div className="bg-white p-6 rounded-lg shadow">
          <h2 className="text-2xl font-semibold mb-4">Organizadores e Seus Eventos</h2>
          <button
            onClick={loadOrganizersReport}
            disabled={loading}
            className="bg-primary-600 text-white px-4 py-2 rounded hover:bg-primary-700 mb-4"
          >
            Gerar Relatório
          </button>

          {organizersReport.length > 0 && (
            <table className="min-w-full divide-y divide-gray-200">
              <thead className="bg-gray-50">
                <tr>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Organizador</th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Email</th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Organização</th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Total Eventos</th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Concluídos</th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Total Participantes</th>
                </tr>
              </thead>
              <tbody className="bg-white divide-y divide-gray-200">
                {organizersReport.map((organizer) => (
                  <tr key={organizer.organizerId}>
                    <td className="px-6 py-4">{organizer.organizerName}</td>
                    <td className="px-6 py-4">{organizer.organizerEmail}</td>
                    <td className="px-6 py-4">{organizer.organization}</td>
                    <td className="px-6 py-4">{organizer.totalEvents}</td>
                    <td className="px-6 py-4">{organizer.completedEvents}</td>
                    <td className="px-6 py-4">{organizer.totalParticipants}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          )}
        </div>
      )}
    </div>
  );
}
