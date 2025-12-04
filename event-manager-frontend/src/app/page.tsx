import Link from 'next/link'

export default function Home() {
  return (
    <div className="space-y-8">
      <div className="text-center">
        <h1 className="text-4xl font-bold text-gray-900 mb-4">
          Sistema Gerenciador de Eventos
        </h1>
        <p className="text-xl text-gray-600 mb-8">
          Plataforma completa para gerenciamento de eventos acadêmicos e corporativos
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        <Link href="/events" className="block p-6 bg-white rounded-lg shadow hover:shadow-lg transition">
          <h2 className="text-2xl font-semibold mb-2 text-primary-600">Eventos</h2>
          <p className="text-gray-600">
            Gerencie eventos, categorias, locais e programação
          </p>
        </Link>

        <Link href="/users" className="block p-6 bg-white rounded-lg shadow hover:shadow-lg transition">
          <h2 className="text-2xl font-semibold mb-2 text-primary-600">Usuários</h2>
          <p className="text-gray-600">
            Administre organizadores, participantes e palestrantes
          </p>
        </Link>

        <Link href="/registrations" className="block p-6 bg-white rounded-lg shadow hover:shadow-lg transition">
          <h2 className="text-2xl font-semibold mb-2 text-primary-600">Inscrições</h2>
          <p className="text-gray-600">
            Controle inscrições, check-in e certificados
          </p>
        </Link>

        <Link href="/stands" className="block p-6 bg-white rounded-lg shadow hover:shadow-lg transition">
          <h2 className="text-2xl font-semibold mb-2 text-primary-600">Stands</h2>
          <p className="text-gray-600">
            Gerencie stands e capture leads via QR Code
          </p>
        </Link>

        <Link href="/evaluations" className="block p-6 bg-white rounded-lg shadow hover:shadow-lg transition">
          <h2 className="text-2xl font-semibold mb-2 text-primary-600">Avaliações</h2>
          <p className="text-gray-600">
            Visualize feedback e avaliações dos participantes
          </p>
        </Link>

        <Link href="/reports" className="block p-6 bg-white rounded-lg shadow hover:shadow-lg transition">
          <h2 className="text-2xl font-semibold mb-2 text-primary-600">Relatórios</h2>
          <p className="text-gray-600">
            Acesse relatórios analíticos e estatísticas
          </p>
        </Link>
      </div>

      <div className="mt-12 bg-primary-50 p-6 rounded-lg">
        <h2 className="text-2xl font-bold mb-4">Funcionalidades Principais</h2>
        <ul className="space-y-2 text-gray-700">
          <li>✅ CRUD completo para todas as entidades</li>
          <li>✅ Processos de negócio: inscrição, check-in, certificados, leads</li>
          <li>✅ Sistema de QR Code para participantes</li>
          <li>✅ Captura de leads em stands</li>
          <li>✅ Relatórios com agregações MongoDB</li>
          <li>✅ Interface responsiva com Next.js e Tailwind</li>
        </ul>
      </div>
    </div>
  )
}
