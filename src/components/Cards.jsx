import React, { useState, useEffect, useRef } from 'react';
import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, PieChart, Pie, Cell } from 'recharts';

export function Cards() {
  // 1. ESTADO: Banco de Dados Local (LocalStorage)
  const [transactions, setTransactions] = useState(() => {
    const saved = localStorage.getItem('@connected-financeiro:transactions');
    return saved ? JSON.parse(saved) : [];
  });

  // 2. ESTADOS DO FORMULÁRIO E BUSCA
  const [description, setDescription] = useState('');
  const [amount, setAmount] = useState('');
  const [type, setType] = useState('entrada');
  const [category, setCategory] = useState('Dízimos e Ofertas');
  const [date, setDate] = useState(new Date().toISOString().split('T')[0]);
  const [searchTerm, setSearchTerm] = useState(''); // Estado para a barra de pesquisa

  const formRef = useRef(null);

  // 3. CATEGORIAS PARA A IGREJA
  const categoriasEntrada = ['Dízimos e Ofertas', 'Doações Especiais', 'Eventos', 'Outras Entradas'];
  const categoriasSaida = ['Água/Luz/Internet', 'Aluguel/Manutenção', 'Missões/Ação Social', 'Prebenda/Salários', 'Materiais', 'Outras Saídas'];

  // 4. SALVAR AUTOMATICAMENTE
  useEffect(() => {
    localStorage.setItem('@connected-financeiro:transactions', JSON.stringify(transactions));
  }, [transactions]);

  useEffect(() => {
    setCategory(type === 'entrada' ? categoriasEntrada[0] : categoriasSaida[0]);
  }, [type]);

  // 5. CÁLCULOS TOTAIS E INSIGHTS
  const totalEntradas = transactions.filter(t => t.type === 'entrada').reduce((acc, curr) => acc + curr.amount, 0);
  const totalSaidas = transactions.filter(t => t.type === 'saida').reduce((acc, curr) => acc + curr.amount, 0);
  const saldoTotal = totalEntradas - totalSaidas;

  // Cálculo de Porcentagem Gasta (Orçamento)
  const percentualGasto = totalEntradas > 0 ? Math.min(((totalSaidas / totalEntradas) * 100), 100).toFixed(0) : 0;

  // Maior despesa
  const maiorDespesa = transactions.filter(t => t.type === 'saida').sort((a, b) => b.amount - a.amount)[0];

  // Saldo apenas do Mês Atual
  const currentMonth = new Date().getMonth();
  const currentYear = new Date().getFullYear();
  const transacoesMesAtual = transactions.filter(t => {
    const d = new Date(t.date + 'T00:00:00');
    return d.getMonth() === currentMonth && d.getFullYear() === currentYear;
  });
  const entradasMes = transacoesMesAtual.filter(t => t.type === 'entrada').reduce((a, b) => a + b.amount, 0);
  const saidasMes = transacoesMesAtual.filter(t => t.type === 'saida').reduce((a, b) => a + b.amount, 0);
  const saldoMes = entradasMes - saidasMes;

  // 6. DADOS DOS GRÁFICOS
  const chartData = transactions.reduce((acc, transaction) => {
    const dateObj = new Date(transaction.date + 'T00:00:00');
    const dataFormatada = dateObj.toLocaleDateString('pt-BR', { day: '2-digit', month: 'short' });

    const existing = acc.find(item => item.name === dataFormatada);
    if (existing) {
      if (transaction.type === 'entrada') existing.Entradas += transaction.amount;
      if (transaction.type === 'saida') existing.Saidas += transaction.amount;
    } else {
      acc.push({
        name: dataFormatada,
        dateObj: dateObj,
        Entradas: transaction.type === 'entrada' ? transaction.amount : 0,
        Saidas: transaction.type === 'saida' ? transaction.amount : 0,
      });
    }
    return acc;
  }, []).sort((a, b) => a.dateObj - b.dateObj);

  const expensesByCategory = transactions.filter(t => t.type === 'saida').reduce((acc, t) => {
    acc[t.category] = (acc[t.category] || 0) + t.amount;
    return acc;
  }, {});

  const pieData = Object.keys(expensesByCategory).map(key => ({ name: key, value: expensesByCategory[key] }));
  const PIE_COLORS = ['#ef4444', '#f97316', '#f59e0b', '#3b82f6', '#8b5cf6', '#ec4899'];

  // 7. FILTRO DE PESQUISA (Histórico)
  const filteredTransactions = transactions.filter(t =>
    t.description.toLowerCase().includes(searchTerm.toLowerCase()) ||
    t.category.toLowerCase().includes(searchTerm.toLowerCase())
  );

  // 8. FUNÇÕES DE AÇÃO
  const handleQuickAdd = (newType) => {
    setType(newType);
    if (formRef.current) {
      formRef.current.scrollIntoView({ behavior: 'smooth' });
      formRef.current.querySelector('input').focus();
    }
  };

  const handleAddTransaction = (e) => {
    e.preventDefault();
    if (!description || !amount || !date) return;

    const newTransaction = {
      id: Date.now(),
      description,
      amount: parseFloat(amount.replace(',', '.')),
      type, category, date,
    };

    setTransactions([newTransaction, ...transactions]);
    setDescription(''); setAmount('');
  };

  const handleDelete = (id) => {
    if (window.confirm('Deseja realmente excluir esta movimentação?')) {
      setTransactions(transactions.filter(t => t.id !== id));
    }
  };

  const formatCurrency = (value) => new Intl.NumberFormat('pt-BR', { style: 'currency', currency: 'BRL' }).format(value || 0);

  // Data de hoje por extenso
  const todayFormatted = new Date().toLocaleDateString('pt-BR', { weekday: 'long', day: 'numeric', month: 'long' });

  return (
    <div className="min-h-screen bg-neutral-950 pb-12 font-sans">
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-6">

        {/* CABEÇALHO DO DASHBOARD */}
        <div className="flex flex-col sm:flex-row justify-between items-start sm:items-end gap-4">
          <div>
            <h2 className="text-2xl font-bold text-white tracking-tight">Olá, Tesoureiro 👋</h2>
            <p className="text-sm text-neutral-400 capitalize">{todayFormatted}</p>
          </div>
          <button
            onClick={() => {
              const csv = "Data,Descricao,Categoria,Tipo,Valor\n" + transactions.map(t => `${t.date},${t.description},${t.category},${t.type},${t.amount}`).join("\n");
              const link = document.createElement("a");
              link.href = URL.createObjectURL(new Blob([csv], { type: 'text/csv' }));
              link.download = "relatorio_igreja.csv";
              link.click();
            }}
            className="flex items-center gap-2 bg-neutral-900 border border-neutral-800 hover:bg-neutral-800 hover:border-neutral-700 text-neutral-300 px-4 py-2 rounded-lg text-sm transition-all shadow-sm"
          >
            <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4" /></svg>
            Exportar CSV
          </button>
        </div>

        {/* --- 1. CARDS DE RESUMO --- */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {/* Entradas */}
          <div className="bg-neutral-900 border border-neutral-800 p-5 rounded-xl flex flex-col justify-between group relative overflow-hidden">
            <div className="flex justify-between items-start mb-4">
              <div className="flex items-center gap-3">
                <div className="bg-emerald-500/10 p-2.5 rounded-lg"><svg className="w-5 h-5 text-emerald-500" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7h8m0 0v8m0-8l-8 8-4-4-6 6" /></svg></div>
                <h3 className="text-neutral-400 font-medium text-sm">Entradas Totais</h3>
              </div>
              <button onClick={() => handleQuickAdd('entrada')} className="opacity-0 group-hover:opacity-100 bg-neutral-800 hover:bg-emerald-600 text-neutral-400 hover:text-white rounded-md p-1.5 transition-all shadow-sm" title="Nova Entrada">
                <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" /></svg>
              </button>
            </div>
            <div>
              <p className="text-3xl font-bold text-white tracking-tight">{formatCurrency(totalEntradas)}</p>
              <p className="text-xs text-emerald-500 mt-1 font-medium">+ {formatCurrency(entradasMes)} no mês atual</p>
            </div>
          </div>

          {/* Saídas com Barra de Progresso */}
          <div className="bg-neutral-900 border border-neutral-800 p-5 rounded-xl flex flex-col justify-between group relative overflow-hidden">
            <div className="flex justify-between items-start mb-4">
              <div className="flex items-center gap-3">
                <div className="bg-red-500/10 p-2.5 rounded-lg"><svg className="w-5 h-5 text-red-500" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 17h8m0 0V9m0 8l-8-8-4 4-6-6" /></svg></div>
                <h3 className="text-neutral-400 font-medium text-sm">Saídas Totais</h3>
              </div>
              <button onClick={() => handleQuickAdd('saida')} className="opacity-0 group-hover:opacity-100 bg-neutral-800 hover:bg-red-600 text-neutral-400 hover:text-white rounded-md p-1.5 transition-all shadow-sm" title="Nova Saída">
                <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" /></svg>
              </button>
            </div>
            <div>
              <p className="text-3xl font-bold text-white tracking-tight">{formatCurrency(totalSaidas)}</p>
              {/* Barra de Progresso do Orçamento */}
              <div className="mt-2 flex items-center gap-2">
                <div className="flex-1 h-1.5 bg-neutral-800 rounded-full overflow-hidden">
                  <div className={`h-full rounded-full ${percentualGasto > 80 ? 'bg-red-500' : percentualGasto > 50 ? 'bg-amber-500' : 'bg-blue-500'}`} style={{ width: `${percentualGasto}%` }}></div>
                </div>
                <span className="text-[10px] text-neutral-500 font-medium">{percentualGasto}% da receita</span>
              </div>
            </div>
          </div>

          {/* Saldo */}
          <div className="bg-blue-600 p-5 rounded-xl flex flex-col justify-between relative overflow-hidden shadow-lg shadow-blue-900/20">
            <div className="relative z-10">
              <div className="flex justify-between items-start mb-4">
                <div className="flex items-center gap-3">
                  <div className="bg-white/20 p-2.5 rounded-lg"><svg className="w-5 h-5 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z" /></svg></div>
                  <h3 className="text-blue-100 font-medium text-sm">Saldo em Caixa</h3>
                </div>
              </div>
              <div>
                <p className="text-3xl font-bold text-white tracking-tight">{formatCurrency(saldoTotal)}</p>
                <p className="text-xs text-blue-200 mt-1 font-medium">Balanço do mês: {saldoMes >= 0 ? '+' : ''}{formatCurrency(saldoMes)}</p>
              </div>
            </div>
            <div className="absolute top-0 right-0 -mt-10 -mr-10 w-40 h-40 bg-white opacity-10 rounded-full blur-2xl pointer-events-none"></div>
          </div>
        </div>

        {/* --- 2. ÁREA PRINCIPAL: GRÁFICOS, HISTÓRICO E FORMULÁRIO --- */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">

          {/* Lado Esquerdo (2/3) */}
          <div className="lg:col-span-2 space-y-6">

            {/* Gráfico */}
            <div className="bg-neutral-900 border border-neutral-800 p-6 rounded-xl">
              <div className="flex justify-between items-center mb-6">
                <h3 className="text-lg font-bold text-white">Fluxo Diário</h3>
                <span className="text-xs font-medium bg-neutral-800 text-neutral-400 px-2 py-1 rounded">Geral</span>
              </div>
              <div className="h-64 w-full">
                {chartData.length > 0 ? (
                  <ResponsiveContainer width="100%" height="100%">
                    <AreaChart data={chartData} margin={{ top: 10, right: 0, left: -20, bottom: 0 }}>
                      <defs>
                        <linearGradient id="colorEntradas" x1="0" y1="0" x2="0" y2="1"><stop offset="5%" stopColor="#10B981" stopOpacity={0.3} /><stop offset="95%" stopColor="#10B981" stopOpacity={0} /></linearGradient>
                        <linearGradient id="colorSaidas" x1="0" y1="0" x2="0" y2="1"><stop offset="5%" stopColor="#EF4444" stopOpacity={0.3} /><stop offset="95%" stopColor="#EF4444" stopOpacity={0} /></linearGradient>
                      </defs>
                      <CartesianGrid strokeDasharray="3 3" stroke="#262626" vertical={false} />
                      <XAxis dataKey="name" stroke="#737373" fontSize={12} tickLine={false} axisLine={false} />
                      <YAxis stroke="#737373" fontSize={12} tickLine={false} axisLine={false} tickFormatter={(value) => `R$${value}`} />
                      <Tooltip contentStyle={{ backgroundColor: '#171717', borderColor: '#262626', color: '#fff', borderRadius: '8px' }} />
                      <Area type="monotone" dataKey="Entradas" stroke="#10B981" strokeWidth={2} fillOpacity={1} fill="url(#colorEntradas)" />
                      <Area type="monotone" dataKey="Saidas" stroke="#EF4444" strokeWidth={2} fillOpacity={1} fill="url(#colorSaidas)" />
                    </AreaChart>
                  </ResponsiveContainer>
                ) : (
                  <div className="flex h-full items-center justify-center text-neutral-600 text-sm">Adicione dados para visualizar o gráfico.</div>
                )}
              </div>
            </div>

            {/* Histórico com Busca Integrada */}
            <div className="bg-neutral-900 border border-neutral-800 rounded-xl overflow-hidden">
              <div className="p-5 border-b border-neutral-800 flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
                <h3 className="text-lg font-bold text-white">Histórico de Transações</h3>
                {/* Barra de Pesquisa */}
                <div className="relative w-full sm:w-64">
                  <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                    <svg className="h-4 w-4 text-neutral-500" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" /></svg>
                  </div>
                  <input
                    type="text"
                    placeholder="Buscar (ex: Dízimo, Luz)..."
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                    className="w-full bg-neutral-950 border border-neutral-800 text-white rounded-lg pl-9 pr-3 py-2 text-sm outline-none focus:border-blue-500 transition-colors"
                  />
                </div>
              </div>

              <div className="overflow-x-auto max-h-80">
                {filteredTransactions.length > 0 ? (
                  <table className="w-full text-left text-sm text-neutral-400">
                    <thead className="bg-neutral-950/50 text-neutral-500 uppercase text-xs sticky top-0 backdrop-blur-sm">
                      <tr>
                        <th className="px-5 py-3 font-medium">Data</th>
                        <th className="px-5 py-3 font-medium">Descrição</th>
                        <th className="px-5 py-3 font-medium">Categoria</th>
                        <th className="px-5 py-3 font-medium text-right">Valor</th>
                        <th className="px-5 py-3 font-medium text-center">Ação</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-neutral-800">
                      {filteredTransactions.map((t) => (
                        <tr key={t.id} className="hover:bg-neutral-800/50 transition-colors">
                          <td className="px-5 py-3 whitespace-nowrap">{t.date.split('-').reverse().join('/')}</td>
                          <td className="px-5 py-3 text-white font-medium">{t.description}</td>
                          <td className="px-5 py-3">
                            <span className="bg-neutral-800 border border-neutral-700 px-2.5 py-1 rounded-md text-xs">{t.category}</span>
                          </td>
                          <td className={`px-5 py-3 text-right font-medium whitespace-nowrap ${t.type === 'entrada' ? 'text-emerald-500' : 'text-red-500'}`}>
                            {t.type === 'entrada' ? '+' : '-'} {formatCurrency(t.amount)}
                          </td>
                          <td className="px-5 py-3 text-center">
                            <button onClick={() => handleDelete(t.id)} className="p-1.5 text-neutral-500 hover:bg-red-500/10 hover:text-red-500 rounded-md transition-colors" title="Excluir">
                              <svg className="w-4 h-4 mx-auto" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" /></svg>
                            </button>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                ) : (
                  <div className="p-12 text-center text-neutral-500 text-sm flex flex-col items-center">
                    <svg className="w-8 h-8 mb-3 text-neutral-600" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9.172 16.172a4 4 0 015.656 0M9 10h.01M15 10h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" /></svg>
                    {searchTerm ? 'Nenhuma transação encontrada para esta busca.' : 'Nenhuma movimentação registrada.'}
                  </div>
                )}
              </div>
            </div>
          </div>

          {/* Lado Direito (1/3) */}
          <div className="space-y-6">

            {/* Formulário Fixo */}
            <div ref={formRef} className="bg-neutral-900 border border-neutral-800 p-6 rounded-xl">
              <h3 className="text-lg font-bold text-white mb-4">Novo Lançamento</h3>

              <div className="flex bg-neutral-950 p-1 rounded-lg mb-5 border border-neutral-800">
                <button onClick={() => handleQuickAdd('entrada')} className={`flex-1 py-1.5 text-sm font-medium rounded-md transition-colors ${type === 'entrada' ? 'bg-emerald-500/10 text-emerald-500 border border-emerald-500/20' : 'text-neutral-500 hover:text-neutral-300'}`}>Entrada</button>
                <button onClick={() => handleQuickAdd('saida')} className={`flex-1 py-1.5 text-sm font-medium rounded-md transition-colors ${type === 'saida' ? 'bg-red-500/10 text-red-500 border border-red-500/20' : 'text-neutral-500 hover:text-neutral-300'}`}>Saída</button>
              </div>

              <form onSubmit={handleAddTransaction} className="space-y-4">
                <div>
                  <label className="block text-[11px] font-semibold uppercase tracking-wider text-neutral-500 mb-1.5">Descrição</label>
                  <input type="text" value={description} onChange={(e) => setDescription(e.target.value)} placeholder="Ex: Dizimo culto domingo" className="w-full bg-neutral-950 border border-neutral-800 text-white rounded-lg px-3 py-2.5 text-sm outline-none focus:border-blue-500 transition-colors" required />
                </div>

                <div className="flex gap-4">
                  <div className="flex-1">
                    <label className="block text-[11px] font-semibold uppercase tracking-wider text-neutral-500 mb-1.5">Valor (R$)</label>
                    <input type="number" step="0.01" value={amount} onChange={(e) => setAmount(e.target.value)} placeholder="0,00" className="w-full bg-neutral-950 border border-neutral-800 text-white rounded-lg px-3 py-2.5 text-sm outline-none focus:border-blue-500 transition-colors" required />
                  </div>
                  <div className="flex-1">
                    <label className="block text-[11px] font-semibold uppercase tracking-wider text-neutral-500 mb-1.5">Data</label>
                    <input type="date" value={date} onChange={(e) => setDate(e.target.value)} className="w-full bg-neutral-950 border border-neutral-800 text-neutral-300 rounded-lg px-3 py-2.5 text-sm outline-none focus:border-blue-500 transition-colors" required />
                  </div>
                </div>

                <div>
                  <label className="block text-[11px] font-semibold uppercase tracking-wider text-neutral-500 mb-1.5">Categoria</label>
                  <select value={category} onChange={(e) => setCategory(e.target.value)} className="w-full bg-neutral-950 border border-neutral-800 text-white rounded-lg px-3 py-2.5 text-sm outline-none focus:border-blue-500 transition-colors cursor-pointer">
                    {type === 'entrada' ? categoriasEntrada.map(c => <option key={c} value={c}>{c}</option>) : categoriasSaida.map(c => <option key={c} value={c}>{c}</option>)}
                  </select>
                </div>

                <button type="submit" className={`w-full font-bold py-3 rounded-lg text-white text-sm transition-all shadow-lg mt-2 flex items-center justify-center gap-2 ${type === 'entrada' ? 'bg-emerald-600 hover:bg-emerald-500 shadow-emerald-900/20' : 'bg-red-600 hover:bg-red-500 shadow-red-900/20'}`}>
                  <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" /></svg>
                  Salvar Lançamento
                </button>
              </form>
            </div>

            {/* Insight Inteligente: Maior Despesa */}
            {maiorDespesa && (
              <div className="bg-gradient-to-br from-neutral-900 to-neutral-950 border border-neutral-800 p-5 rounded-xl flex items-center gap-4">
                <div className="bg-amber-500/10 p-3 rounded-full text-amber-500">
                  <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" /></svg>
                </div>
                <div>
                  <p className="text-xs font-semibold text-neutral-400 uppercase tracking-wide">Atenção: Maior Despesa</p>
                  <p className="text-white font-bold text-lg">{maiorDespesa.description}</p>
                  <p className="text-sm text-red-400 font-medium">{formatCurrency(maiorDespesa.amount)} <span className="text-neutral-500 text-xs font-normal">({maiorDespesa.date.split('-').reverse().join('/')})</span></p>
                </div>
              </div>
            )}

            {/* Gráfico de Pizza */}
            <div className="bg-neutral-900 border border-neutral-800 p-6 rounded-xl">
              <h3 className="text-lg font-bold text-white mb-2">Despesas por Categoria</h3>
              <div className="h-48 w-full">
                {pieData.length > 0 ? (
                  <ResponsiveContainer width="100%" height="100%">
                    <PieChart>
                      <Pie data={pieData} cx="50%" cy="50%" innerRadius={45} outerRadius={75} paddingAngle={5} dataKey="value" stroke="none">
                        {pieData.map((entry, index) => <Cell key={`cell-${index}`} fill={PIE_COLORS[index % PIE_COLORS.length]} />)}
                      </Pie>
                      <Tooltip formatter={(value) => formatCurrency(value)} contentStyle={{ backgroundColor: '#171717', borderColor: '#262626', color: '#fff', borderRadius: '8px', fontSize: '12px' }} />
                    </PieChart>
                  </ResponsiveContainer>
                ) : (
                  <p className="text-neutral-600 text-sm h-full flex items-center justify-center">Nenhuma saída registrada.</p>
                )}
              </div>
              <div className="flex flex-wrap gap-x-4 gap-y-2 mt-2">
                {pieData.map((entry, index) => (
                  <div key={index} className="flex items-center gap-1.5 text-xs text-neutral-400">
                    <span className="w-2.5 h-2.5 rounded-sm" style={{ backgroundColor: PIE_COLORS[index % PIE_COLORS.length] }}></span>
                    {entry.name}
                  </div>
                ))}
              </div>
            </div>

          </div>
        </div>

      </section>
    </div>
  );
}