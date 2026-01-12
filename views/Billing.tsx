import React, { useState, useMemo, useEffect } from 'react';
import { Transaction } from '../types';
import { 
  BarChart, 
  Bar, 
  XAxis, 
  YAxis, 
  CartesianGrid, 
  Tooltip, 
  ResponsiveContainer,
} from 'recharts';
import { 
  Download, 
  Filter, 
  CreditCard, 
  ArrowUpRight, 
  ArrowDownLeft, 
  Calendar, 
  Plus, 
  Search,
  List,
  Activity,
  Repeat,
  CheckCircle2,
  Clock,
  Box,
  FileText,
  Info
} from 'lucide-react';

export const Billing: React.FC = () => {
  const [activeTab, setActiveTab] = useState<'overview' | 'transactions' | 'subscriptions'>('overview');

  // --- Overview State ---
  const [periodMode, setPeriodMode] = useState<'month' | 'range'>('month');
  const [selectedMonth, setSelectedMonth] = useState('2023-11');
  const [overviewRange, setOverviewRange] = useState({ start: '2023-11-01', end: '2023-11-07' });

  // --- Transactions Tab State ---
  const [txDateRange, setTxDateRange] = useState({ start: '2023-11-01', end: '2023-12-31' });
  const [txTypeFilter, setTxTypeFilter] = useState<'all' | 'charge' | 'expense'>('all');
  const [txSearch, setTxSearch] = useState('');

  // --- Subscription Tab State ---
  const [selectedSubApp, setSelectedSubApp] = useState<string>(''); // Must select App first
  const [selectedSubCycleId, setSelectedSubCycleId] = useState<string>('');

  // Extended Mock Data
  const allTransactions: Transaction[] = [
    { 
      id: 't1', 
      transactionNo: 'LSH-20231107-0045',
      date: '2023-11-07 14:30:22', 
      type: 'expense', 
      category: 'api',
      amount: -240, 
      balanceAfter: 6080,
      description: 'API调用: 通用生成 (LLM)', 
      module: '智能期刊投稿系统' 
    },
    { 
      id: 't2', 
      transactionNo: 'LSH-20231106-0812',
      date: '2023-11-06 09:15:11', 
      type: 'expense', 
      category: 'api',
      amount: -150, 
      balanceAfter: 6320,
      description: 'API调用: 微信客服', 
      module: '微信AI客服系统' 
    },
    { 
      id: 't3', 
      transactionNo: 'LSH-20231105-9921',
      date: '2023-11-05 18:00:00', 
      type: 'charge', 
      category: 'topup',
      amount: 5000, 
      balanceAfter: 6470,
      description: '积分充值 - 支付宝', 
      module: 'Wallet' 
    },
    { 
      id: 't4', 
      transactionNo: 'LSH-20231105-0102',
      date: '2023-11-05 10:20:45', 
      type: 'expense', 
      category: 'api',
      amount: -50, 
      balanceAfter: 1470,
      description: 'API调用: 图像生成', 
      module: 'Flux 图像生成' 
    },
    { 
      id: 't5', 
      transactionNo: 'LSH-20231104-5512',
      date: '2023-11-04 11:11:30', 
      type: 'expense', 
      category: 'subscription',
      amount: -1200, 
      balanceAfter: 1520,
      description: '月付订阅: 智能投稿系统', 
      module: '智能期刊投稿系统' 
    },
    { 
      id: 't6', 
      transactionNo: 'LSH-20231031-1102',
      date: '2023-10-31 09:20:15', 
      type: 'expense', 
      category: 'api',
      amount: -100, 
      balanceAfter: 2720,
      description: 'API调用: 数据分析', 
      module: '智能期刊投稿系统' 
    },
  ];

  // Mock Data for Subscription History
  const subscriptionHistory = [
    { id: 's1', appName: '智能期刊投稿系统', planName: '年度专业版', cycle: '2023-11', period: '2023-11-01 ~ 2023-12-01', cost: 2999, status: 'active', usage: '12,450 / 40,000' },
    { id: 's2', appName: '微信AI客服系统', planName: '月付基础版', cycle: '2023-11', period: '2023-11-05 ~ 2023-12-05', cost: 99, status: 'active', usage: '800 / 2,000' },
    { id: 's3', appName: '智能期刊投稿系统', planName: '年度专业版', cycle: '2023-10', period: '2023-10-01 ~ 2023-11-01', cost: 0, status: 'completed', usage: '38,200 / 40,000' },
    { id: 's4', appName: '微信AI客服系统', planName: '月付基础版', cycle: '2023-10', period: '2023-10-05 ~ 2023-11-05', cost: 99, status: 'completed', usage: '1,950 / 2,000' },
  ];

  // Derive unique apps for the dropdown
  const uniqueSubApps = useMemo(() => {
    return Array.from(new Set(subscriptionHistory.map(s => s.appName)));
  }, [subscriptionHistory]);

  // Set default app selection
  useEffect(() => {
    if (activeTab === 'subscriptions' && !selectedSubApp && uniqueSubApps.length > 0) {
      setSelectedSubApp(uniqueSubApps[0]);
    }
  }, [activeTab, uniqueSubApps, selectedSubApp]);

  // Derive available cycles for selected app
  const availableCycles = useMemo(() => {
    return subscriptionHistory.filter(s => s.appName === selectedSubApp);
  }, [selectedSubApp, subscriptionHistory]);

  // Auto-select latest cycle when app changes
  useEffect(() => {
    if (availableCycles.length > 0) {
      setSelectedSubCycleId(availableCycles[0].id);
    } else {
      setSelectedSubCycleId('');
    }
  }, [selectedSubApp, availableCycles]);

  // --- Logic for Overview Tab ---
  const overviewTransactions = useMemo(() => {
    return allTransactions.filter(t => {
      const tDate = t.date.split(' ')[0];
      if (periodMode === 'month') {
        return tDate.startsWith(selectedMonth);
      } else {
        return tDate >= overviewRange.start && tDate <= overviewRange.end;
      }
    });
  }, [allTransactions, periodMode, selectedMonth, overviewRange]);

  const overviewStats = useMemo(() => {
    let income = 0;
    let expense = 0;
    overviewTransactions.forEach(t => {
      if (t.amount > 0) income += t.amount;
      else expense += Math.abs(t.amount);
    });
    return { income, expense, net: income - expense };
  }, [overviewTransactions]);

  const chartData = useMemo(() => {
    const dayMap: Record<string, { date: string, income: number, expense: number }> = {};
    overviewTransactions.forEach(t => {
      const dateKey = t.date.split(' ')[0].substring(5); // MM-DD
      if (!dayMap[dateKey]) dayMap[dateKey] = { date: dateKey, income: 0, expense: 0 };
      if (t.amount > 0) dayMap[dateKey].income += t.amount;
      else dayMap[dateKey].expense += Math.abs(t.amount);
    });
    return Object.values(dayMap).sort((a, b) => a.date.localeCompare(b.date));
  }, [overviewTransactions]);

  // --- Logic for Transactions Tab ---
  const filteredTransactions = useMemo(() => {
    return allTransactions.filter(t => {
      const tDate = t.date.split(' ')[0];
      
      // Date Range Filter
      if (txDateRange.start && tDate < txDateRange.start) return false;
      if (txDateRange.end && tDate > txDateRange.end) return false;

      // Type Filter
      if (txTypeFilter !== 'all') {
        if (txTypeFilter === 'charge' && t.amount < 0) return false;
        if (txTypeFilter === 'expense' && t.amount > 0) return false;
      }

      // Search Filter
      if (txSearch) {
        const lowerQ = txSearch.toLowerCase();
        return (
          t.transactionNo.toLowerCase().includes(lowerQ) ||
          t.description.toLowerCase().includes(lowerQ) ||
          t.module.toLowerCase().includes(lowerQ)
        );
      }

      return true;
    });
  }, [allTransactions, txDateRange, txTypeFilter, txSearch]);

  // --- Logic for Subscription Consumption Details ---
  const activeSubscriptionRecord = useMemo(() => {
    return availableCycles.find(c => c.id === selectedSubCycleId);
  }, [availableCycles, selectedSubCycleId]);

  const subscriptionConsumptionDetails = useMemo(() => {
    if (!activeSubscriptionRecord) return [];
    
    // Parse dates from "2023-11-01 ~ 2023-12-01"
    const [startStr, endStr] = activeSubscriptionRecord.period.split(' ~ ').map(s => s.trim());
    
    return allTransactions.filter(t => {
      const tDate = t.date.split(' ')[0];
      // Filter 1: Within Cycle Date Range
      const inRange = tDate >= startStr && tDate <= endStr;
      // Filter 2: Matches App Name (using module field as proxy for this mock)
      const isAppMatch = t.module === activeSubscriptionRecord.appName;
      // Filter 3: Is an expense (consumption)
      const isExpense = t.amount < 0;
      // Filter 4: Is NOT a subscription fee (exclude monthly/annual plan purchase costs)
      const isNotSubscriptionFee = t.category !== 'subscription';

      return inRange && isAppMatch && isExpense && isNotSubscriptionFee;
    });
  }, [allTransactions, activeSubscriptionRecord]);

  return (
    <div className="space-y-6 animate-fade-in pb-10 flex flex-col h-[calc(100vh-100px)]">
      
      {/* Page Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 shrink-0">
        <div>
           <h2 className="text-2xl font-bold text-slate-900">积分账单与流水</h2>
           <p className="text-slate-500 text-sm mt-1">管理账户积分余额，查看详细的积分消耗流水。</p>
        </div>
        <button className="flex items-center gap-2 px-4 py-2 bg-white border border-slate-200 text-slate-600 rounded-lg text-sm hover:bg-slate-50 hover:text-indigo-600 transition-colors shadow-sm">
             <Download size={16} /> 导出报表
        </button>
      </div>

      {/* Global Balance Card (Persistent) */}
      <div className="shrink-0 bg-gradient-to-r from-slate-900 to-slate-800 rounded-2xl p-6 text-white shadow-xl relative overflow-hidden flex flex-col md:flex-row items-center justify-between gap-8">
          <div className="relative z-10 flex-1">
             <div className="flex items-center gap-3 mb-4 opacity-80">
               <div className="p-2 bg-white/10 rounded-lg backdrop-blur-sm">
                 <CreditCard size={20} className="text-indigo-300" />
               </div>
               <span className="text-slate-300 font-medium tracking-wide">当前账户积分</span>
             </div>
             <div className="flex items-baseline gap-3">
                <span className="text-4xl font-bold tracking-tight">6,080</span>
                <span className="text-base font-medium text-indigo-300">积分</span>
             </div>
          </div>
          <div className="relative z-10">
             <button className="flex items-center justify-center gap-2 px-6 py-2.5 bg-indigo-600 hover:bg-indigo-500 text-white rounded-lg font-semibold shadow-lg transition-all">
                <Plus size={18} />
                充值积分
             </button>
          </div>
          {/* Deco */}
          <div className="absolute top-0 right-0 w-64 h-64 bg-indigo-600 rounded-full blur-[80px] opacity-20 pointer-events-none -mr-16 -mt-16"></div>
      </div>

      {/* Tabs Navigation */}
      <div className="shrink-0 border-b border-slate-200">
         <div className="flex gap-8">
            <button 
               onClick={() => setActiveTab('overview')}
               className={`pb-3 text-sm font-medium border-b-2 transition-colors flex items-center gap-2 ${activeTab === 'overview' ? 'border-indigo-600 text-indigo-600' : 'border-transparent text-slate-500 hover:text-slate-700'}`}
            >
               <Activity size={16} />
               积分分析
            </button>
            <button 
               onClick={() => setActiveTab('subscriptions')}
               className={`pb-3 text-sm font-medium border-b-2 transition-colors flex items-center gap-2 ${activeTab === 'subscriptions' ? 'border-indigo-600 text-indigo-600' : 'border-transparent text-slate-500 hover:text-slate-700'}`}
            >
               <Repeat size={16} />
               订阅消耗
            </button>
            <button 
               onClick={() => setActiveTab('transactions')}
               className={`pb-3 text-sm font-medium border-b-2 transition-colors flex items-center gap-2 ${activeTab === 'transactions' ? 'border-indigo-600 text-indigo-600' : 'border-transparent text-slate-500 hover:text-slate-700'}`}
            >
               <List size={16} />
               流水明细
            </button>
         </div>
      </div>

      {/* Tab Content: Overview */}
      {activeTab === 'overview' && (
         <div className="space-y-6 animate-fade-in overflow-y-auto">

            {/* Added Info Banner for Overview */}
            <div className="bg-blue-50 border border-blue-200 rounded-xl p-4 flex items-start gap-3">
               <Info className="text-blue-600 shrink-0 mt-0.5" size={20} />
               <div className="text-sm text-blue-900">
                  <p className="font-bold mb-1">此处仅统计基于账户余额的消耗</p>
                  <p className="opacity-90 leading-relaxed">
                     本页面的数据分析仅包含余额充值与按量计费（Pay-as-you-go）的流水。
                     <br />
                     如果您订阅了应用套餐（如月付/年付），其赠送的固定积分额度消耗**不包含**在此统计中。如需查看套餐额度使用详情，请切换至“订阅消耗”标签页。
                  </p>
               </div>
            </div>
            
            {/* Period Filter (Overview Specific) */}
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 bg-white p-4 rounded-xl border border-slate-200 shadow-sm">
               <div className="flex items-center gap-2 text-slate-700 font-bold">
                  <Calendar size={18} className="text-indigo-500" />
                  <span>统计周期</span>
               </div>
               <div className="flex flex-wrap items-center gap-3">
                  <div className="flex bg-slate-100 p-1 rounded-lg">
                     <button 
                       onClick={() => setPeriodMode('month')}
                       className={`px-3 py-1 text-xs font-medium rounded-md transition-all ${periodMode === 'month' ? 'bg-white text-indigo-600 shadow-sm' : 'text-slate-500 hover:text-slate-700'}`}
                     >
                       按月
                     </button>
                     <button 
                       onClick={() => setPeriodMode('range')}
                       className={`px-3 py-1 text-xs font-medium rounded-md transition-all ${periodMode === 'range' ? 'bg-white text-indigo-600 shadow-sm' : 'text-slate-500 hover:text-slate-700'}`}
                     >
                       自定义
                     </button>
                  </div>
                  {periodMode === 'month' ? (
                     <input type="month" value={selectedMonth} onChange={e => setSelectedMonth(e.target.value)} className="text-sm bg-white border border-slate-200 rounded-md px-2 py-1" />
                  ) : (
                     <div className="flex items-center gap-2">
                        <input type="date" value={overviewRange.start} onChange={e => setOverviewRange({...overviewRange, start: e.target.value})} className="text-sm border border-slate-200 rounded-md px-2 py-1" />
                        <span className="text-slate-400">-</span>
                        <input type="date" value={overviewRange.end} onChange={e => setOverviewRange({...overviewRange, end: e.target.value})} className="text-sm border border-slate-200 rounded-md px-2 py-1" />
                     </div>
                  )}
               </div>
            </div>

            {/* Stats Grid */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
               <div className="bg-white p-5 rounded-xl border border-slate-200 shadow-sm">
                  <div className="text-sm text-slate-500 mb-2">本期获得积分</div>
                  <div className="text-2xl font-bold text-slate-900">+{overviewStats.income.toLocaleString()}</div>
               </div>
               <div className="bg-white p-5 rounded-xl border border-slate-200 shadow-sm">
                  <div className="text-sm text-slate-500 mb-2">本期消耗积分</div>
                  <div className="text-2xl font-bold text-slate-900">{overviewStats.expense > 0 ? '-' : ''}{overviewStats.expense.toLocaleString()}</div>
               </div>
               <div className="bg-white p-5 rounded-xl border border-slate-200 shadow-sm">
                  <div className="text-sm text-slate-500 mb-2">积分净增长</div>
                  <div className={`text-2xl font-bold ${overviewStats.net >= 0 ? 'text-emerald-600' : 'text-red-600'}`}>
                     {overviewStats.net > 0 ? '+' : ''}{overviewStats.net.toLocaleString()}
                  </div>
               </div>
            </div>

            {/* Chart Row */}
            <div className="grid grid-cols-1 gap-6 h-80">
               {/* Bar Chart - Expanded to full width, only Expense */}
               <div className="bg-white p-6 rounded-xl border border-slate-200 shadow-sm flex flex-col w-full">
                  <h3 className="text-sm font-bold text-slate-700 mb-4 flex items-center gap-2">
                     <Activity size={16} /> 积分消耗趋势 (日)
                  </h3>
                  <div className="flex-1 min-h-0">
                     <ResponsiveContainer width="100%" height="100%">
                        <BarChart data={chartData}>
                           <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f1f5f9" />
                           <XAxis dataKey="date" axisLine={false} tickLine={false} tick={{fill: '#64748b', fontSize: 12}} dy={10} />
                           <YAxis axisLine={false} tickLine={false} tick={{fill: '#64748b', fontSize: 12}} />
                           <Tooltip cursor={{fill: '#f8fafc'}} formatter={(value: number) => [value, '消耗积分']} />
                           {/* Removed Income Bar */}
                           <Bar dataKey="expense" name="消耗" fill="#ef4444" radius={[4, 4, 0, 0]} barSize={30} />
                        </BarChart>
                     </ResponsiveContainer>
                  </div>
               </div>
               {/* Removed Pie Chart */}
            </div>
         </div>
      )}

      {/* Tab Content: Subscriptions Consumption Details (Revised) */}
      {activeTab === 'subscriptions' && (
        <div className="flex-1 flex flex-col space-y-4 animate-fade-in min-h-0">
           
           {/* Filters Bar - Strictly App + Cycle */}
           <div className="bg-white p-4 rounded-xl border border-slate-200 shadow-sm flex flex-col lg:flex-row gap-4 lg:items-center">
              
              {/* App Selector */}
              <div className="flex-1">
                 <label className="block text-xs font-bold text-slate-500 uppercase mb-1.5 ml-1">选择应用 (必选)</label>
                 <div className="relative">
                    <Box size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
                    <select 
                       value={selectedSubApp}
                       onChange={(e) => setSelectedSubApp(e.target.value)}
                       className="w-full pl-9 pr-4 py-2 bg-slate-50 border border-slate-200 rounded-lg text-sm font-medium focus:outline-none focus:ring-2 focus:ring-indigo-500"
                    >
                       {uniqueSubApps.map(app => (
                          <option key={app} value={app}>{app}</option>
                       ))}
                    </select>
                 </div>
              </div>

              {/* Cycle Selector */}
              <div className="flex-[1.5]">
                 <label className="block text-xs font-bold text-slate-500 uppercase mb-1.5 ml-1">订阅账期 (日期范围)</label>
                 <div className="relative">
                    <Calendar size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
                    <select 
                       value={selectedSubCycleId}
                       onChange={(e) => setSelectedSubCycleId(e.target.value)}
                       className="w-full pl-9 pr-4 py-2 bg-slate-50 border border-slate-200 rounded-lg text-sm font-medium focus:outline-none focus:ring-2 focus:ring-indigo-500"
                    >
                       {availableCycles.length === 0 && <option value="">无可用账期</option>}
                       {availableCycles.map(cycle => (
                          <option key={cycle.id} value={cycle.id}>
                             {cycle.cycle} ({cycle.period})
                          </option>
                       ))}
                    </select>
                 </div>
              </div>

              <div className="hidden lg:block w-[1px] h-10 bg-slate-100 mx-2"></div>
              
              <div className="flex-1 flex items-end">
                 <div className="bg-indigo-50 text-indigo-700 px-4 py-2 rounded-lg text-sm flex items-center gap-2 w-full justify-center lg:justify-start border border-indigo-100">
                    <CheckCircle2 size={16} />
                    <span>显示该账期内消耗明细</span>
                 </div>
              </div>
           </div>

           {/* Results Area */}
           <div className="flex-1 bg-white border border-slate-200 rounded-xl overflow-hidden shadow-sm flex flex-col min-h-0">
               {activeSubscriptionRecord ? (
                  <div className="flex flex-col h-full">
                     {/* Summary Card for this Cycle */}
                     <div className="p-5 border-b border-slate-100 bg-slate-50/50 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
                        <div>
                           <div className="flex items-center gap-2 mb-1">
                              <h3 className="font-bold text-slate-900 text-lg">{activeSubscriptionRecord.appName}</h3>
                              <span className="px-2 py-0.5 bg-indigo-100 text-indigo-700 rounded text-xs font-bold">
                                 {activeSubscriptionRecord.planName}
                              </span>
                           </div>
                           <p className="text-sm text-slate-500 font-mono">
                              周期: {activeSubscriptionRecord.period}
                           </p>
                        </div>
                        <div className="flex items-center gap-6">
                           <div>
                              <div className="text-xs text-slate-400 uppercase font-bold">本期已用</div>
                              <div className="text-xl font-bold text-slate-900">{activeSubscriptionRecord.usage.split(' / ')[0]}</div>
                           </div>
                           <div className="h-8 w-[1px] bg-slate-200"></div>
                           <div>
                              <div className="text-xs text-slate-400 uppercase font-bold">总额度</div>
                              <div className="text-xl font-bold text-slate-500">{activeSubscriptionRecord.usage.split(' / ')[1]}</div>
                           </div>
                        </div>
                     </div>

                     {/* Details Table */}
                     <div className="flex-1 overflow-auto">
                        <table className="w-full text-left text-sm relative">
                           <thead className="bg-white text-slate-500 font-medium border-b border-slate-200 sticky top-0 z-10">
                              <tr>
                                 <th className="px-6 py-3 w-48">消耗时间</th>
                                 <th className="px-6 py-3">操作/描述</th>
                                 <th className="px-6 py-3 text-right">消耗积分</th>
                              </tr>
                           </thead>
                           <tbody className="divide-y divide-slate-50">
                              {subscriptionConsumptionDetails.length > 0 ? (
                                 subscriptionConsumptionDetails.map(t => (
                                    <tr key={t.id} className="hover:bg-slate-50 transition-colors">
                                       <td className="px-6 py-3 text-slate-600 font-mono text-xs">
                                          {t.date}
                                       </td>
                                       <td className="px-6 py-3">
                                          <div className="font-medium text-slate-900">{t.description}</div>
                                          <div className="text-xs text-slate-400">{t.transactionNo}</div>
                                       </td>
                                       <td className="px-6 py-3 text-right font-mono font-bold text-slate-700">
                                          {t.amount}
                                       </td>
                                    </tr>
                                 ))
                              ) : (
                                 <tr>
                                    <td colSpan={3} className="px-6 py-12 text-center text-slate-400">
                                       <FileText size={32} className="mx-auto mb-2 opacity-20" />
                                       <p>该周期内暂无详细消耗记录</p>
                                    </td>
                                 </tr>
                              )}
                           </tbody>
                        </table>
                     </div>
                  </div>
               ) : (
                  <div className="flex-1 flex flex-col items-center justify-center text-slate-400">
                     <Filter size={48} className="mb-4 opacity-10" />
                     <p>请选择应用与账期以查看明细</p>
                  </div>
               )}
           </div>
        </div>
      )}

      {/* Tab Content: Transactions (Detailed Query) */}
      {activeTab === 'transactions' && (
         <div className="flex-1 flex flex-col space-y-4 animate-fade-in min-h-0">
            
            {/* Added Info Banner for Transactions */}
            <div className="bg-blue-50 border border-blue-200 rounded-xl p-4 flex items-start gap-3 shrink-0">
               <Info className="text-blue-600 shrink-0 mt-0.5" size={20} />
               <div className="text-sm text-blue-900">
                  <p className="font-bold mb-1">此处仅展示账户余额变动明细</p>
                  <p className="opacity-90 leading-relaxed">
                     下方列表仅包含余额充值、API按量扣费等资金往来记录。
                     应用订阅套餐周期内的固定额度扣减记录**不在此列出**。
                  </p>
               </div>
            </div>

            {/* Powerful Filter Bar */}
            <div className="bg-white p-4 rounded-xl border border-slate-200 shadow-sm flex flex-col xl:flex-row gap-4 xl:items-center justify-between shrink-0">
               
               {/* Left: Date & Type */}
               <div className="flex flex-col md:flex-row gap-4">
                  <div className="flex items-center gap-2">
                     <span className="text-sm font-medium text-slate-600 whitespace-nowrap">日期范围:</span>
                     <input 
                        type="date" 
                        value={txDateRange.start}
                        onChange={(e) => setTxDateRange({...txDateRange, start: e.target.value})}
                        className="px-3 py-1.5 bg-slate-50 border border-slate-200 rounded-lg text-sm outline-none focus:ring-2 focus:ring-indigo-500"
                     />
                     <span className="text-slate-400">-</span>
                     <input 
                        type="date" 
                        value={txDateRange.end}
                        onChange={(e) => setTxDateRange({...txDateRange, end: e.target.value})}
                        className="px-3 py-1.5 bg-slate-50 border border-slate-200 rounded-lg text-sm outline-none focus:ring-2 focus:ring-indigo-500"
                     />
                  </div>

                  <div className="flex items-center gap-2">
                     <span className="text-sm font-medium text-slate-600 whitespace-nowrap">流水类型:</span>
                     <div className="flex bg-slate-100 p-1 rounded-lg">
                        <button 
                           onClick={() => setTxTypeFilter('all')}
                           className={`px-3 py-1 text-xs font-medium rounded-md transition-all ${txTypeFilter === 'all' ? 'bg-white text-slate-800 shadow-sm' : 'text-slate-500 hover:text-slate-700'}`}
                        >
                           全部
                        </button>
                        <button 
                           onClick={() => setTxTypeFilter('charge')}
                           className={`px-3 py-1 text-xs font-medium rounded-md transition-all ${txTypeFilter === 'charge' ? 'bg-white text-emerald-600 shadow-sm' : 'text-slate-500 hover:text-slate-700'}`}
                        >
                           获取
                        </button>
                        <button 
                           onClick={() => setTxTypeFilter('expense')}
                           className={`px-3 py-1 text-xs font-medium rounded-md transition-all ${txTypeFilter === 'expense' ? 'bg-white text-slate-800 shadow-sm' : 'text-slate-500 hover:text-slate-700'}`}
                        >
                           消耗
                        </button>
                     </div>
                  </div>
               </div>

               {/* Right: Search */}
               <div className="relative w-full xl:w-64">
                  <Search size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
                  <input 
                     type="text" 
                     placeholder="搜索流水号/描述/模块..."
                     value={txSearch}
                     onChange={(e) => setTxSearch(e.target.value)}
                     className="w-full pl-9 pr-4 py-2 bg-slate-50 border border-slate-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:bg-white transition-all"
                  />
               </div>
            </div>

            {/* Full Height Table */}
            <div className="flex-1 bg-white border border-slate-200 rounded-xl overflow-hidden shadow-sm flex flex-col min-h-0">
               <div className="overflow-auto flex-1">
                  <table className="w-full text-left text-sm relative">
                     <thead className="bg-slate-50 text-slate-500 font-medium border-b border-slate-200 sticky top-0 z-10 shadow-[0_1px_3px_rgba(0,0,0,0.05)]">
                        <tr>
                           <th className="px-6 py-4 w-48 bg-slate-50">时间 / 流水号</th>
                           <th className="px-6 py-4 w-32 bg-slate-50">类型</th>
                           <th className="px-6 py-4 bg-slate-50">业务摘要</th>
                           <th className="px-6 py-4 w-32 text-right bg-slate-50">变动数值</th>
                           <th className="px-6 py-4 w-32 text-right bg-slate-50">积分快照</th>
                        </tr>
                     </thead>
                     <tbody className="divide-y divide-slate-50">
                        {filteredTransactions.length > 0 ? filteredTransactions.map((t) => (
                           <tr key={t.id} className="group hover:bg-slate-50 transition-colors">
                              <td className="px-6 py-4">
                                 <div className="text-slate-900 font-medium">{t.date}</div>
                                 <div className="font-mono text-xs text-slate-400 mt-0.5">{t.transactionNo}</div>
                              </td>
                              <td className="px-6 py-4">
                                 {t.type === 'charge' ? (
                                    <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-emerald-50 text-emerald-700 text-xs font-medium border border-emerald-100">
                                       <ArrowDownLeft size={12} /> 获取
                                    </span>
                                 ) : (
                                    <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-slate-100 text-slate-600 text-xs font-medium border border-slate-200">
                                       <ArrowUpRight size={12} /> 消耗
                                    </span>
                                 )}
                              </td>
                              <td className="px-6 py-4">
                                 <div className="font-medium text-slate-900">{t.description}</div>
                                 <div className="text-xs text-slate-500 mt-0.5 flex items-center gap-1">
                                    <span className="w-1.5 h-1.5 rounded-full bg-indigo-300"></span>
                                    {t.module}
                                 </div>
                              </td>
                              <td className={`px-6 py-4 text-right font-mono font-bold text-base ${t.amount > 0 ? 'text-emerald-600' : 'text-slate-800'}`}>
                                 {t.amount > 0 ? '+' : ''}{t.amount.toLocaleString()}
                              </td>
                              <td className="px-6 py-4 text-right font-mono text-slate-500">
                                 {t.balanceAfter.toLocaleString()}
                              </td>
                           </tr>
                        )) : (
                           <tr>
                              <td colSpan={5} className="px-6 py-12 text-center text-slate-400">
                                 <div className="flex flex-col items-center justify-center">
                                    <Filter size={32} className="mb-2 opacity-20" />
                                    <p>未找到符合条件的交易记录</p>
                                    <button 
                                       onClick={() => { setTxDateRange({start:'', end:''}); setTxSearch(''); setTxTypeFilter('all'); }}
                                       className="mt-2 text-indigo-600 hover:text-indigo-700 text-xs font-medium"
                                    >
                                       清除筛选条件
                                    </button>
                                 </div>
                              </td>
                           </tr>
                        )}
                     </tbody>
                  </table>
               </div>
               <div className="p-4 border-t border-slate-200 bg-slate-50 flex justify-between items-center text-xs text-slate-500 shrink-0">
                  <div>显示 {filteredTransactions.length} 条记录</div>
                  <div className="flex gap-2">
                     <button disabled className="px-3 py-1 bg-white border border-slate-200 rounded text-slate-300 cursor-not-allowed">上一页</button>
                     <button disabled className="px-3 py-1 bg-white border border-slate-200 rounded text-slate-300 cursor-not-allowed">下一页</button>
                  </div>
               </div>
            </div>
         </div>
      )}
    </div>
  );
};