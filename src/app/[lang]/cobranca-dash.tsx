"use client";

import React, { useState } from 'react';

// Tipos de dados para o Dashboard Financeiro
interface DelaySummary {
  id: string;
  range: string; // Ex: '1 a 15 dias'
  clientCount: number;
  totalAmount: string;
  status: 'controlado' | 'alerta' | 'critico';
}

interface DefaultingClient {
  id: string;
  code: string;
  name: string;
  daysLate: number;
  amount: string;
  status: 'pendente' | 'notificado' | 'negociando';
  lastContact: string;
}

export default function FinancialDashboard() {
  const [activeMenu, setActiveMenu] = useState('dashboard');

  // Dados simulados do Dashboard
  const metrics = {
    totalClients: 1250,
    defaultingClients: 42,
    overdueAmount: 'R$ 58.400,00',
    recoveredToday: 'R$ 3.250,00',
  };

  const delaySummaries: DelaySummary[] = [
    { id: '1', range: '1 a 15 dias', clientCount: 25, totalAmount: 'R$ 12.000,00', status: 'controlado' },
    { id: '2', range: '16 a 30 dias', clientCount: 10, totalAmount: 'R$ 15.400,00', status: 'alerta' },
    { id: '3', range: '31 a 60 dias', clientCount: 5, totalAmount: 'R$ 11.000,00', status: 'critico' },
    { id: '4', range: '+ de 60 dias', clientCount: 2, totalAmount: 'R$ 20.000,00', status: 'critico' },
  ];

  const clients: DefaultingClient[] = [
    { id: 'C-01', code: 'CLI-1042', name: 'Tech Solutions LTDA', daysLate: 45, amount: 'R$ 8.500,00', status: 'negociando', lastContact: 'Ontem' },
    { id: 'C-02', code: 'CLI-2099', name: 'Mercado Silva', daysLate: 12, amount: 'R$ 1.200,00', status: 'pendente', lastContact: 'Nenhum' },
    { id: 'C-03', code: 'CLI-0855', name: 'Construtora Alpha', daysLate: 65, amount: 'R$ 15.000,00', status: 'notificado', lastContact: 'Há 3 dias' },
    { id: 'C-04', code: 'CLI-3011', name: 'Padaria Central', daysLate: 5, amount: 'R$ 450,00', status: 'pendente', lastContact: 'Nenhum' },
  ];

  const menuItems = [
    { id: 'dashboard', label: 'Dashboard', icon: '📊' },
    { id: 'clients', label: 'Todos os Clientes', icon: '👥' },
    { id: 'defaulting', label: 'Inadimplentes', icon: '⚠️' },
    { id: 'payments', label: 'Pagamentos', icon: '💵' },
    { id: 'campaigns', label: 'Avisos em Massa', icon: '📢' },
    { id: 'reports', label: 'Relatórios', icon: '📈' },
    { id: 'settings', label: 'Configurações', icon: '⚙️' },
  ];

  return (
    <div className="h-screen w-full flex bg-slate-100 font-sans text-slate-800 overflow-hidden">
      
      {/* 1. BARRA LATERAL (SIDEBAR) */}
      <aside className="w-64 bg-slate-900 text-slate-300 flex flex-col shrink-0 shadow-xl">
        {/* Identificação da Empresa / Sistema */}
        <div className="p-6 border-b border-slate-800 flex items-center gap-3">
          <div className="bg-blue-600 text-white font-black text-xl w-10 h-10 rounded-lg flex items-center justify-center shadow-md">
            FIN
          </div>
          <div>
            <h2 className="font-bold text-white text-lg leading-tight">Gestão Financeira</h2>
            <span className="text-xs text-slate-400">Painel de Cobrança</span>
          </div>
        </div>

        {/* Links de Navegação */}
        <nav className="flex-grow p-4 space-y-1.5 overflow-y-auto">
          {menuItems.map((item) => {
            const isActive = activeMenu === item.id;
            return (
              <button
                key={item.id}
                onClick={() => setActiveMenu(item.id)}
                className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl font-medium text-sm transition-all ${
                  isActive
                    ? 'bg-blue-600 text-white shadow-md font-semibold'
                    : 'hover:bg-slate-800 text-slate-400 hover:text-slate-200'
                }`}
              >
                <span className="text-lg">{item.icon}</span>
                <span>{item.label}</span>
              </button>
            );
          })}
        </nav>

        {/* Perfil do Gerente no Rodapé da Sidebar */}
        <div className="p-4 border-t border-slate-800 bg-slate-950/50 flex items-center gap-3">
          <div className="w-9 h-9 rounded-full bg-slate-700 flex items-center justify-center font-bold text-slate-200 border border-slate-600">
            AM
          </div>
          <div className="overflow-hidden">
            <p className="text-sm font-semibold text-white truncate">Ana Mendes</p>
            <span className="text-xs text-slate-400 block truncate">Gerente Financeira</span>
          </div>
        </div>
      </aside>

      {/* 2. ÁREA DE CONTEÚDO PRINCIPAL */}
      <div className="flex-grow flex flex-col h-full overflow-y-auto">
        
        {/* Cabeçalho Topo */}
        <header className="bg-white px-8 py-5 border-b border-slate-200 flex justify-between items-center shrink-0">
          <div>
            <h1 className="text-2xl font-bold text-slate-900">Visão Geral de Inadimplência</h1>
            <p className="text-sm text-slate-500 mt-0.5">Acompanhamento de pagamentos em atraso e fluxo de cobrança</p>
          </div>
          <div className="flex items-center gap-3">
            <span className="bg-blue-100 text-blue-800 text-xs font-bold px-3 py-1.5 rounded-full flex items-center gap-1.5 border border-blue-200">
              <span className="w-2 h-2 rounded-full bg-blue-500 animate-ping"></span>
              Régua de Cobrança Ativa
            </span>
          </div>
        </header>

        {/* Conteúdo do Dashboard */}
        <main className="p-8 space-y-8 flex-grow">
          
          {/* CARDS DE MÉTRICAS PRINCIPAIS */}
          <section className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            
            {/* Metric 1: Total de Clientes */}
            <div className="bg-white p-6 rounded-xl border border-slate-200 shadow-sm flex items-center justify-between">
              <div>
                <span className="text-slate-500 text-sm font-semibold uppercase tracking-wider">Carteira Ativa</span>
                <div className="text-4xl font-extrabold text-slate-900 mt-1">{metrics.totalClients}</div>
                <span className="text-xs text-slate-400 mt-2 block">Clientes registrados</span>
              </div>
              <div className="w-14 h-14 bg-slate-50 text-slate-600 rounded-xl flex items-center justify-center text-2xl border border-slate-100">
                👥
              </div>
            </div>

            {/* Metric 2: Clientes Inadimplentes */}
            <div className="bg-white p-6 rounded-xl border border-slate-200 shadow-sm flex items-center justify-between">
              <div>
                <span className="text-slate-500 text-sm font-semibold uppercase tracking-wider">Inadimplentes</span>
                <div className="text-4xl font-extrabold text-orange-600 mt-1">{metrics.defaultingClients}</div>
                <span className="text-xs text-orange-600/80 font-medium mt-2 block">Com 1+ dias de atraso</span>
              </div>
              <div className="w-14 h-14 bg-orange-50 text-orange-600 rounded-xl flex items-center justify-center text-2xl border border-orange-100">
                ⚠️
              </div>
            </div>

            {/* Metric 3: Valor Total em Atraso */}
            <div className="bg-white p-6 rounded-xl border border-slate-200 shadow-sm flex items-center justify-between">
              <div>
                <span className="text-slate-500 text-sm font-semibold uppercase tracking-wider">Valor em Atraso</span>
                <div className="text-3xl font-extrabold text-red-600 mt-1">{metrics.overdueAmount}</div>
                <span className="text-xs text-red-600/80 font-medium mt-2 block">Risco de fluxo de caixa</span>
              </div>
              <div className="w-14 h-14 bg-red-50 text-red-600 rounded-xl flex items-center justify-center text-2xl border border-red-100">
                📉
              </div>
            </div>

            {/* Metric 4: Recuperado Hoje */}
            <div className="bg-white p-6 rounded-xl border border-slate-200 shadow-sm flex items-center justify-between">
              <div>
                <span className="text-slate-500 text-sm font-semibold uppercase tracking-wider">Recuperado Hoje</span>
                <div className="text-3xl font-extrabold text-green-600 mt-1">{metrics.recoveredToday}</div>
                <span className="text-xs text-green-600/80 font-medium mt-2 block">Acordos e parcelas pagas</span>
              </div>
              <div className="w-14 h-14 bg-green-50 text-green-600 rounded-xl flex items-center justify-center text-2xl border border-green-100">
                💰
              </div>
            </div>

          </section>

          {/* PAINEL DIVIDIDO: RESUMO POR FAIXA DE ATRASO E LISTA DE CLIENTES */}
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            
            {/* Coluna 1: Resumo por Faixa de Atraso */}
            <section className="lg:col-span-1 bg-white p-6 rounded-xl border border-slate-200 shadow-sm flex flex-col justify-between">
              <div>
                <div className="flex justify-between items-center mb-6">
                  <h3 className="text-lg font-bold text-slate-900">Faixas de Atraso</h3>
                  <span className="text-xs font-semibold text-slate-500 bg-slate-100 px-2.5 py-1 rounded-md">Total: {metrics.defaultingClients}</span>
                </div>

                <div className="space-y-4">
                  {delaySummaries.map((summary) => (
                    <div key={summary.id} className="p-4 rounded-lg bg-slate-50 border border-slate-200 flex items-center justify-between">
                      <div>
                        <h4 className="font-bold text-slate-800 text-sm">{summary.range}</h4>
                        <div className="text-xs text-slate-500 mt-1 flex gap-3">
                          <span>👥 {summary.clientCount} Clientes</span>
                          <span className="font-medium text-slate-700">{summary.totalAmount}</span>
                        </div>
                      </div>

                      <span className={`text-xs font-bold px-2 py-1 rounded ${
                        summary.status === 'controlado' 
                          ? 'bg-blue-100 text-blue-800' 
                          : summary.status === 'alerta' 
                          ? 'bg-orange-100 text-orange-800' 
                          : 'bg-red-100 text-red-800'
                      }`}>
                        {summary.status.toUpperCase()}
                      </span>
                    </div>
                  ))}
                </div>
              </div>

              <button className="w-full mt-6 bg-slate-100 hover:bg-slate-200 text-slate-700 font-bold text-sm py-3 rounded-lg border border-slate-300 transition-colors">
                + Configurar Réguas de Cobrança
              </button>
            </section>

            {/* Coluna 2: Tabela de Clientes em Atraso */}
            <section className="lg:col-span-2 bg-white p-6 rounded-xl border border-slate-200 shadow-sm">
              <div className="flex justify-between items-center mb-6">
                <div>
                  <h3 className="text-lg font-bold text-slate-900">Fila de Cobrança</h3>
                  <p className="text-xs text-slate-500">Clientes aguardando notificação ou negociação</p>
                </div>
                <button className="bg-blue-600 hover:bg-blue-700 text-white font-bold text-xs px-4 py-2 rounded-lg transition-colors">
                  Enviar Lembretes em Massa
                </button>
              </div>

              <div className="overflow-x-auto">
                <table className="w-full text-left text-sm">
                  <thead>
                    <tr className="border-b border-slate-200 text-slate-500 font-semibold bg-slate-50/50">
                      <th className="pb-3 px-3">Cliente</th>
                      <th className="pb-3 px-3 text-center">Dias Atraso</th>
                      <th className="pb-3 px-3">Valor Devido</th>
                      <th className="pb-3 px-3">Status da Cobrança</th>
                      <th className="pb-3 px-3 text-right">Ação</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-100">
                    {clients.map((client) => (
                      <tr key={client.id} className="hover:bg-slate-50/80 transition-colors group">
                        <td className="py-3.5 px-3">
                          <span className="font-bold text-slate-900">{client.name}</span>
                          <span className="block text-xs text-slate-500">{client.code} • Último contato: {client.lastContact}</span>
                        </td>
                        <td className="py-3.5 px-3 text-center">
                          <span className="font-bold text-red-600 bg-red-50 px-2 py-1 rounded">{client.daysLate}</span>
                        </td>
                        <td className="py-3.5 px-3 font-bold text-slate-800">{client.amount}</td>
                        <td className="py-3.5 px-3">
                          <span className={`text-xs font-bold px-2.5 py-1 rounded-full ${
                            client.status === 'pendente' 
                              ? 'bg-red-100 text-red-800' 
                              : client.status === 'negociando'
                              ? 'bg-amber-100 text-amber-800'
                              : 'bg-blue-100 text-blue-800'
                          }`}>
                            {client.status === 'pendente' ? 'Cobrança Pendente' : client.status === 'negociando' ? 'Em Negociação' : 'Notificado'}
                          </span>
                        </td>
                        <td className="py-3.5 px-3 text-right">
                          <button className="text-blue-600 hover:text-blue-800 font-semibold text-xs border border-blue-200 hover:bg-blue-50 px-3 py-1.5 rounded transition-colors">
                            {client.status === 'pendente' ? 'Cobrar Agora' : 'Atualizar'}
                          </button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </section>

          </div>

        </main>
      </div>

    </div>
  );
}