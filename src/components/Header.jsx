import React from 'react';

export function Header() {
  return (
    <header className="bg-black shadow-md shadow-gray-800 border-b border-gray-900">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">

          {/* Lado Esquerdo: Logo e Título */}
          <div className="flex items-center gap-3">
            <div className="bg-blue-600 p-2 rounded-lg text-white shadow-sm">
              <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor" className="w-5 h-5">
                <path strokeLinecap="round" strokeLinejoin="round" d="M12 6v12m-3-2.818l.879.659c1.171.879 3.07.879 4.242 0 1.172-.879 1.172-2.303 0-3.182C13.536 12.219 12.768 12 12 12c-.725 0-1.45-.22-2.003-.659-1.106-.879-1.106-2.303 0-3.182s2.9-.879 4.006 0l.415.33M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
            </div>
            <div>
              <h1 className="text-lg font-extrabold text-white tracking-tight">
                Connected <span className="text-blue-500">Financeiro</span>
              </h1>
              <p className="text-[10px] text-gray-400 font-medium -mt-1">Gestão da Igreja</p>
            </div>
          </div>

          {/* Centro: Menu de Navegação */}
          <nav className="hidden md:flex space-x-8">
            <a href="#" className="text-gray-400 border-b-2 border-transparent hover:text-white hover:border-blue-500 px-1 py-1.5 font-medium text-sm transition-colors cursor-pointer">
              Visão Geral
            </a>
            <a href="#" className="text-gray-400 border-b-2 border-transparent hover:text-white hover:border-blue-500 px-1 py-1.5 font-medium text-sm transition-colors cursor-pointer">
              Entradas
            </a>
            <a href="#" className="text-gray-400 border-b-2 border-transparent hover:text-white hover:border-blue-500 px-1 py-1.5 font-medium text-sm transition-colors cursor-pointer">
              Saídas
            </a>
            <a href="#" className="text-gray-400 border-b-2 border-transparent hover:text-white hover:border-blue-500 px-1 py-1.5 font-medium text-sm transition-colors cursor-pointer">
              Relatórios
            </a>
          </nav>

          {/* Lado Direito: Ações Rápidas e Perfil */}
          <div className="flex items-center gap-4 sm:gap-6">

            {/* Ícones de Ação (Sininho e Engrenagem) */}
            <div className="hidden sm:flex items-center gap-3 border-r border-gray-800 pr-4 sm:pr-6">

              {/* Notificações */}
              <button className="relative p-2 text-gray-400 hover:text-white transition-colors rounded-full hover:bg-gray-900 cursor-pointer">
                <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor" className="w-5 h-5">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M14.857 17.082a23.848 23.848 0 005.454-1.31A8.967 8.967 0 0118 9.75v-.7V9A6 6 0 006 9v.75a8.967 8.967 0 01-2.312 6.022c1.733.64 3.56 1.085 5.455 1.31m5.714 0a24.255 24.255 0 01-5.714 0m5.714 0a3 3 0 11-5.714 0" />
                </svg>
                {/* Bolinha azul indicadora */}
                <span className="absolute top-1.5 right-1.5 w-2 h-2 bg-blue-500 rounded-full border border-black"></span>
              </button>

              {/* Configurações */}
              <button className="p-2 text-gray-400 hover:text-white transition-colors rounded-full hover:bg-gray-900 cursor-pointer">
                <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor" className="w-5 h-5">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M10.325 4.317c.426-1.756 2.924-1.756 3.35 0a1.724 1.724 0 002.573 1.066c1.543-.94 3.31.826 2.37 2.37a1.724 1.724 0 001.065 2.572c1.756.426 1.756 2.924 0 3.35a1.724 1.724 0 00-1.066 2.573c.94 1.543-.826 3.31-2.37 2.37a1.724 1.724 0 00-2.572 1.065c-.426 1.756-2.924 1.756-3.35 0a1.724 1.724 0 00-2.573-1.066c-1.543.94-3.31-.826-2.37-2.37a1.724 1.724 0 00-1.065-2.572c-1.756-.426-1.756-2.924 0-3.35a1.724 1.724 0 001.066-2.573c-.94-1.543.826-3.31 2.37-2.37.996.608 2.296.07 2.572-1.065z" />
                  <path strokeLinecap="round" strokeLinejoin="round" d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
                </svg>
              </button>
            </div>

            {/* Perfil do Usuário (Botão clicável) */}
            <div className="flex items-center gap-3 cursor-pointer group">
              <div className="hidden sm:block text-right">
                <p className="text-sm font-bold text-white group-hover:text-blue-400 transition-colors">Tesoureiro</p>
                <p className="text-[10px] text-gray-500 uppercase tracking-wider">Administrador</p>
              </div>

              {/* Avatar com Ícone */}
              <div className="h-9 w-9 rounded-full bg-blue-900/40 flex items-center justify-center text-blue-500 border border-blue-500/20 group-hover:bg-blue-600/30 transition-colors">
                <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor" className="w-5 h-5">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M15.75 6a3.75 3.75 0 11-7.5 0 3.75 3.75 0 017.5 0zM4.501 20.118a7.5 7.5 0 0114.998 0A17.933 17.933 0 0112 21.75c-2.676 0-5.216-.584-7.499-1.632z" />
                </svg>
              </div>

              {/* Seta para baixo */}
              <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor" className="w-4 h-4 text-gray-600 group-hover:text-gray-400 transition-colors">
                <path strokeLinecap="round" strokeLinejoin="round" d="M19.5 8.25l-7.5 7.5-7.5-7.5" />
              </svg>
            </div>

            {/* Menu Mobile */}
            <button className="md:hidden text-gray-400 hover:text-white transition-colors cursor-pointer">
              <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor" className="w-6 h-6">
                <path strokeLinecap="round" strokeLinejoin="round" d="M3 12h18M3 6h18M3 18h18" />
              </svg>
            </button>

          </div>

        </div>
      </div>
    </header>
  );
}