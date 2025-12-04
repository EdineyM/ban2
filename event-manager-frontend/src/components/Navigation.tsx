'use client';

import Link from 'next/link';
import { useAuth } from '@/contexts/AuthContext';
import { useRouter } from 'next/navigation';

export default function Navigation() {
  const { user, logout, isAuthenticated, isAdmin, isOrganizer } = useAuth();
  const router = useRouter();

  const handleLogout = () => {
    logout();
    router.push('/login');
  };

  return (
    <nav className="bg-primary-600 text-white shadow-lg">
      <div className="container mx-auto px-4">
        <div className="flex items-center justify-between h-16">
          <Link href="/" className="text-xl font-bold">
            Gerenciador de Eventos
          </Link>
          
          {isAuthenticated ? (
            <>
              <div className="flex space-x-4">
                <Link href="/events" className="hover:bg-primary-700 px-3 py-2 rounded">
                  Eventos
                </Link>
                
                {isAdmin && (
                  <Link href="/users" className="hover:bg-primary-700 px-3 py-2 rounded">
                    Usuários
                  </Link>
                )}
                
                <Link href="/registrations" className="hover:bg-primary-700 px-3 py-2 rounded">
                  Inscrições
                </Link>
                
                {isOrganizer && (
                  <>
                    <Link href="/stands" className="hover:bg-primary-700 px-3 py-2 rounded">
                      Stands
                    </Link>
                    <Link href="/leads" className="hover:bg-primary-700 px-3 py-2 rounded">
                      Leads
                    </Link>
                    <Link href="/reports" className="hover:bg-primary-700 px-3 py-2 rounded">
                      Relatórios
                    </Link>
                  </>
                )}
                
                <Link href="/evaluations" className="hover:bg-primary-700 px-3 py-2 rounded">
                  Avaliações
                </Link>
              </div>
              
              <div className="flex items-center space-x-4">
                <span className="text-sm">
                  {user?.name} <span className="text-primary-200">({user?.role})</span>
                </span>
                <button
                  onClick={handleLogout}
                  className="bg-primary-700 hover:bg-primary-800 px-4 py-2 rounded transition"
                >
                  Sair
                </button>
              </div>
            </>
          ) : (
            <div className="flex space-x-4">
              <Link href="/login" className="hover:bg-primary-700 px-4 py-2 rounded">
                Entrar
              </Link>
              <Link href="/register" className="bg-primary-700 hover:bg-primary-800 px-4 py-2 rounded">
                Registrar
              </Link>
            </div>
          )}
        </div>
      </div>
    </nav>
  );
}
