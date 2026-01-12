import React, { useState, useEffect } from 'react';
import { AppConfig, SubscriptionPeriod, User, UserSubscription } from '../types';
import { Bot, MessageSquare, Image, BarChart3, ArrowRight, Copy, Zap, Gem, X, Check, Coins, Calculator, Gift, Link, CheckCircle, Plus, Calendar, TrendingUp, Clock, RefreshCw, AlertTriangle } from 'lucide-react';

interface ApplicationsProps {
  user: User;
  onNavigate: (view: string) => void;
}

export const Applications: React.FC<ApplicationsProps> = ({ user, onNavigate }) => {
  const [selectedApp, setSelectedApp] = useState<AppConfig | null>(null);
  
  // Manage subscriptions state to allow toggling options
  const [activeSubscriptions, setActiveSubscriptions] = useState<UserSubscription[]>([
    {
      id: 'sub_1',
      appId: '1',
      appName: '智能期刊投稿系统',
      planName: '年度专业版',
      status: 'active',
      startDate: '2023-01-01',
      endDate: '2023-12-31', // Valid for a year
      cyclePointsLimit: 30000, // Monthly limit
      cyclePointsUsed: 12450, // Used this month
      nextResetDate: '2023-12-01', // Next grant date
      allowOverage: true, // Default to true for this mock
    }
  ]);

  // Temporary state for the modal toggle (Overage permission)
  const [tempOverageEnabled, setTempOverageEnabled] = useState(false);

  // When selectedApp changes, sync the toggle state with existing subscription if present
  useEffect(() => {
    if (selectedApp) {
      const sub = activeSubscriptions.find(s => s.appId === selectedApp.id);
      if (sub) {
        setTempOverageEnabled(sub.allowOverage);
      } else {
        setTempOverageEnabled(false); // Default for new subs
      }
    }
  }, [selectedApp, activeSubscriptions]);

  // Handle saving the preference change
  const handleToggleOverage = (newValue: boolean) => {
    setTempOverageEnabled(newValue);
    if (selectedApp) {
       // If user has a subscription, update it immediately (Mock API call)
       const subIndex = activeSubscriptions.findIndex(s => s.appId === selectedApp.id);
       if (subIndex !== -1) {
          const newSubs = [...activeSubscriptions];
          newSubs[subIndex] = { ...newSubs[subIndex], allowOverage: newValue };
          setActiveSubscriptions(newSubs);
       }
    }
  };

  const apps: AppConfig[] = [
    {
      id: '1',
      name: '智能期刊投稿系统',
      description: '基于多模型协作的智能应用，提供稿件审阅、深度润色与期刊匹配服务。',
      icon: 'bot',
      type: 'workflow',
      status: 'active',
      inviteCode: 'C76jCUodjrLmJyGNRE8f',
      invitedCount: 3,
      billing: {
        modes: ['subscription'],
        items: [
           { id: 'b1', name: '稿件初审', description: '基于AI的快速查重与格式审查', unit: '篇', cost: 100 },
           { id: 'b2', name: '深度润色', description: '专家级模型进行全文语法与逻辑优化', unit: '千字', cost: 300 },
           { id: 'b3', name: '期刊匹配报告', description: '分析稿件特征并推荐合适期刊', unit: '份', cost: 50 },
        ],
        subscriptionPlans: [
          { 
            period: 'month', 
            price: 299, 
            currency: '¥', 
            pointsPerCycle: 30000,
            cycleName: '月',
            highlight: '灵活月付',
            features: ['30,000 积分 / 月', '未用完积分可结转至下月', '单次上传上限 50MB']
          },
          { 
            period: 'year', 
            price: 2999, 
            currency: '¥',
            pointsPerCycle: 40000, // Higher limit for annual
            cycleName: '月',
            highlight: '每月多送 10k 积分',
            features: ['40,000 积分 / 月', '全年立省 ¥589', '优先处理队列', '年度使用分析报告']
          }
        ]
      }
    },
    {
      id: '2',
      name: '微信AI客服系统',
      description: '自动化客服应用，集成私有知识库，支持 24 小时微信生态自动回复。',
      icon: 'chat',
      type: 'chat',
      status: 'active',
      inviteCode: 'GuNbsfbsw2sJk57Pwi8b',
      invitedCount: 0,
      billing: {
        modes: ['subscription', 'usage'],
        items: [
           { id: 'c1', name: '普通文本回复', unit: '条', cost: 1 },
           { id: 'c2', name: '图片/文件发送', unit: '条', cost: 5 },
           { id: 'c3', name: '知识库向量检索', description: '每次回复前检索私有知识库', unit: '次', cost: 2 },
        ],
        subscriptionPlans: [
          { 
            period: 'month', 
            price: 99, 
            currency: '¥',
            pointsPerCycle: 2000,
            cycleName: '月',
            features: ['2,000 基础积分 / 月', '包含云服务器托管费', '基础知识库 (100MB)']
          },
          { 
            period: 'quarter', 
            price: 269, 
            currency: '¥',
            pointsPerCycle: 2500,
            cycleName: '月',
            highlight: '季度特惠',
            features: ['2,500 基础积分 / 月', '支持 2 个微信号同时在线', '高级知识库 (1GB)']
          }
        ]
      }
    },
    {
      id: '3',
      name: 'Flux 图像生成',
      description: '专业的图像创意工具应用，集成高性能绘图模型接口。',
      icon: 'image',
      type: 'tool',
      status: 'inactive',
      billing: {
        modes: ['usage'],
        items: [
           { id: 'i1', name: '快速生成 (Flux Schnell)', unit: '张', cost: 20 },
           { id: 'i2', name: '高清生成 (Flux Pro)', unit: '张', cost: 50 },
           { id: 'i3', name: '图像重绘/扩图', unit: '次', cost: 60 },
        ]
      }
    },
    {
      id: '4',
      name: '数据分析专家',
      description: '上传Excel或CSV，应用自动生成业务洞察报告与可视化图表。',
      icon: 'chart',
      type: 'tool',
      status: 'inactive',
      billing: {
        modes: ['usage'],
        items: [
           { id: 'd1', name: '表格结构化分析', unit: 'MB 数据量', cost: 100 },
           { id: 'd2', name: '图表生成', unit: '张', cost: 20 },
        ]
      }
    }
  ];

  const getIcon = (type: string) => {
    switch (type) {
      case 'chat': return <MessageSquare size={24} className="text-blue-500" />;
      case 'image': return <Image size={24} className="text-purple-500" />;
      case 'chart': return <BarChart3 size={24} className="text-emerald-500" />;
      default: return <Bot size={24} className="text-indigo-500" />;
    }
  };

  const getPeriodLabel = (period: SubscriptionPeriod) => {
    switch (period) {
      case 'month': return '月';
      case 'quarter': return '季';
      case 'year': return '年';
      default: return '';
    }
  };

  // Helper to calculate days remaining for RESET
  const getDaysToReset = (resetDate: string) => {
    const end = new Date(resetDate);
    const now = new Date();
    const diffTime = end.getTime() - now.getTime();
    const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
    return diffDays > 0 ? diffDays : 0;
  };

  // Find subscription for the selected app (for modal)
  const currentAppSubscription = selectedApp 
    ? activeSubscriptions.find(sub => sub.appId === selectedApp.id)
    : undefined;

  return (
    <div className="space-y-8 animate-fade-in pb-10">
      
      {/* --- Dashboard Header --- */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-slate-900">概览</h1>
          <p className="text-slate-500 mt-1">管理应用订阅，查看本月额度使用情况。</p>
        </div>
        <div className="flex items-center gap-3">
            <button 
              onClick={() => onNavigate('billing')}
              className="px-4 py-2 bg-indigo-600 text-white rounded-lg text-sm font-medium hover:bg-indigo-700 transition-colors shadow-sm flex items-center gap-2"
            >
              <Plus size={16} />
              充值余额
            </button>
        </div>
      </div>

      {/* --- Global Stats Cards --- */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
         {/* Balance Card */}
         <div className="bg-white p-5 rounded-xl border border-slate-200 shadow-sm flex items-center justify-between relative overflow-hidden group">
            <div className="relative z-10">
               <p className="text-xs font-bold text-slate-500 uppercase tracking-wider">账户可用余额</p>
               <div className="flex items-baseline gap-1 mt-2">
                  <span className="text-3xl font-bold text-slate-900 tracking-tight">{user.balance.toLocaleString()}</span>
                  <span className="text-xs font-medium text-slate-400">积分</span>
               </div>
               <div className="mt-1 text-xs text-emerald-600 flex items-center gap-0.5">
                  <CheckCircle size={10} /> 状态正常
               </div>
            </div>
            <div className="w-12 h-12 bg-indigo-50 rounded-xl flex items-center justify-center text-indigo-600 group-hover:scale-105 transition-transform">
               <Coins size={24} />
            </div>
         </div>

         {/* Usage Card */}
         <div className="bg-white p-5 rounded-xl border border-slate-200 shadow-sm flex items-center justify-between relative overflow-hidden group">
             <div className="relative z-10">
               <p className="text-xs font-bold text-slate-500 uppercase tracking-wider">本月累计消耗</p>
               <div className="flex items-baseline gap-1 mt-2">
                  <span className="text-3xl font-bold text-slate-900 tracking-tight">12,450</span>
                  <span className="text-xs font-medium text-slate-400">积分</span>
               </div>
               <div className="mt-1 text-xs text-slate-400">
                  较上月 <span className="text-emerald-500 font-medium">+12%</span>
               </div>
            </div>
            <div className="w-12 h-12 bg-orange-50 rounded-xl flex items-center justify-center text-orange-600 group-hover:scale-105 transition-transform">
               <TrendingUp size={24} />
            </div>
         </div>

         {/* Active Subs Summary Card */}
          <div className="bg-white p-5 rounded-xl border border-slate-200 shadow-sm flex items-center justify-between relative overflow-hidden group">
             <div className="relative z-10">
               <p className="text-xs font-bold text-slate-500 uppercase tracking-wider">生效应用订阅</p>
               <div className="flex items-baseline gap-1 mt-2">
                  <span className="text-3xl font-bold text-slate-900 tracking-tight">{activeSubscriptions.length}</span>
                  <span className="text-xs font-medium text-slate-400">个应用</span>
               </div>
               <div className="mt-1 text-xs text-purple-600 font-medium cursor-pointer hover:underline">
                  查看详情 &rarr;
               </div>
            </div>
            <div className="w-12 h-12 bg-purple-50 rounded-xl flex items-center justify-center text-purple-600 group-hover:scale-105 transition-transform">
               <Gem size={24} />
            </div>
         </div>
      </div>

      {/* --- Active Subscriptions Dashboard (Monthly Cycle Focus) --- */}
      {activeSubscriptions.length > 0 && (
        <div className="bg-gradient-to-br from-slate-900 via-slate-800 to-indigo-950 rounded-2xl p-6 text-white shadow-xl relative overflow-hidden">
           <div className="relative z-10">
              <div className="flex items-center justify-between mb-6 border-b border-white/10 pb-4">
                 <div className="flex items-center gap-2">
                    <Gem className="text-purple-400" size={20} />
                    <h2 className="text-lg font-bold text-white">我的订阅</h2>
                 </div>
                 <span className="text-xs font-medium text-slate-400">
                    积分按月发放，次月重置
                 </span>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                 {activeSubscriptions.map(sub => {
                   const percentUsed = Math.min(100, Math.round((sub.cyclePointsUsed / sub.cyclePointsLimit) * 100));
                   const daysToReset = getDaysToReset(sub.nextResetDate);
                   
                   return (
                     <div key={sub.id} className="bg-white/5 border border-white/10 rounded-xl p-5 hover:bg-white/10 transition-colors flex flex-col justify-between">
                        <div>
                           <div className="flex justify-between items-start mb-4">
                              <div className="flex items-start gap-3">
                                 <div className="mt-1">
                                    <h3 className="font-bold text-base text-white leading-tight">{sub.appName}</h3>
                                    <div className="text-xs text-slate-400 mt-1 flex items-center gap-2">
                                       <span>{sub.planName}</span>
                                       <span className="opacity-50">|</span>
                                       <span>{sub.endDate} 到期</span>
                                    </div>
                                 </div>
                              </div>
                              <span className="px-2 py-0.5 rounded text-[10px] font-bold bg-emerald-500/20 text-emerald-300 border border-emerald-500/30">
                                 生效中
                              </span>
                           </div>

                           {/* Monthly Cycle Progress */}
                           <div className="mb-1">
                              <div className="flex justify-between text-xs mb-1.5 text-slate-300">
                                 <span>本月额度使用情况</span>
                                 <span className={percentUsed > 80 ? 'text-orange-400' : 'text-slate-300'}>{percentUsed}%</span>
                              </div>
                              <div className="w-full bg-white/10 rounded-full h-2 overflow-hidden">
                                 <div 
                                    className={`h-full rounded-full transition-all duration-1000 ${percentUsed > 80 ? 'bg-orange-500' : 'bg-purple-500'}`} 
                                    style={{ width: `${percentUsed}%` }}
                                 ></div>
                              </div>
                              <div className="flex justify-between items-center text-[11px] text-slate-400 font-mono mt-1.5">
                                 <span>已用 {sub.cyclePointsUsed.toLocaleString()}</span>
                                 <span>额度 {sub.cyclePointsLimit.toLocaleString()}</span>
                              </div>
                           </div>
                        </div>

                        {/* Reset Info & Overage Badge */}
                        <div className="mt-4 pt-3 border-t border-white/5 flex items-center justify-between">
                           <div className="flex items-center gap-1.5 text-xs text-indigo-300">
                              <RefreshCw size={12} />
                              <span>{daysToReset} 天后重置</span>
                           </div>
                           <div className="flex items-center gap-1.5">
                              {sub.allowOverage && (
                                 <span className="text-[10px] bg-amber-500/20 text-amber-300 px-1.5 py-0.5 rounded border border-amber-500/30" title="额度用尽后自动按量计费">
                                    允许超额
                                 </span>
                              )}
                           </div>
                        </div>
                     </div>
                   );
                 })}
              </div>
           </div>
           
           {/* Decorative Background */}
           <div className="absolute top-0 right-0 w-64 h-64 bg-purple-600/20 rounded-full blur-3xl -mr-16 -mt-16 pointer-events-none"></div>
           <div className="absolute bottom-0 left-0 w-48 h-48 bg-indigo-600/20 rounded-full blur-3xl -ml-16 -mb-16 pointer-events-none"></div>
        </div>
      )}

      {/* --- App List Section --- */}
      <div>
         <div className="flex items-center justify-between mb-6">
           <div>
              <h2 className="text-xl font-bold text-slate-900">应用商店</h2>
              <p className="text-slate-500 text-sm mt-1">浏览并接入更多企业级智能应用</p>
           </div>
         </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 xl:grid-cols-3 gap-6">
          {apps.map((app) => {
            const subscription = activeSubscriptions.find(sub => sub.appId === app.id);
            const isSubscribed = !!subscription;

            return (
              <div key={app.id} className="group bg-white rounded-xl border border-slate-200 hover:shadow-xl hover:border-indigo-200 transition-all duration-300 flex flex-col overflow-hidden relative">
                
                <div className="p-6 flex-1 flex flex-col">
                  <div className="flex items-start justify-between mb-4">
                    <div className="w-14 h-14 bg-slate-50 rounded-xl flex items-center justify-center border border-slate-100 group-hover:bg-indigo-50 group-hover:border-indigo-100 transition-colors shadow-sm">
                      {getIcon(app.type)}
                    </div>
                    {/* Subscription Badge */}
                    {isSubscribed ? (
                      <div className="flex flex-col items-end">
                         <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-purple-50 text-purple-700 text-xs font-bold border border-purple-100 shadow-sm">
                           <Gem size={12} className="fill-purple-200" />
                           {subscription.planName}
                         </span>
                         <span className="text-[10px] text-purple-400 mt-1 font-medium">
                           已订阅
                         </span>
                      </div>
                    ) : (
                       <span className="text-[10px] text-slate-400 bg-slate-50 border border-slate-100 px-2 py-1 rounded-md">
                          未订阅
                       </span>
                    )}
                  </div>

                  <h3 className="text-lg font-bold text-slate-900 mb-2">{app.name}</h3>
                  <p className="text-slate-600 text-sm line-clamp-2 h-10 mb-4">
                    {app.description}
                  </p>

                  {/* Pricing Tags */}
                  <div className="flex flex-wrap gap-2 mb-6">
                     {app.billing.modes.includes('usage') && (
                        <div className="flex items-center gap-1.5 text-xs font-medium text-slate-600 bg-slate-50 border border-slate-200 rounded px-2 py-1">
                          <Zap size={12} className="text-amber-500 fill-amber-500" />
                          按量付费
                        </div>
                     )}
                     {app.billing.modes.includes('subscription') && (
                        <div className="flex items-center gap-1.5 text-xs font-medium text-slate-600 bg-slate-50 border border-slate-200 rounded px-2 py-1">
                          <Gem size={12} className="text-purple-500" />
                          订阅套餐
                        </div>
                     )}
                  </div>

                  {/* Invitation Section */}
                  {app.inviteCode && (
                    <div className="mt-auto bg-gradient-to-b from-orange-50/50 to-orange-50/80 border border-orange-100 rounded-lg p-3.5 relative overflow-hidden">
                      <div className="relative z-10">
                         <div className="flex items-center justify-between mb-2">
                            <div className="flex items-center gap-1.5 text-orange-800 font-bold text-sm">
                               <Gift size={14} className="text-orange-600" />
                               <span>邀请有礼</span>
                            </div>
                            <span className="text-[10px] font-bold text-orange-600 bg-white/80 px-2 py-0.5 rounded-full border border-orange-100 shadow-sm">
                               进度: {app.invitedCount || 0}/10
                            </span>
                         </div>
                         
                         <div className="w-full bg-orange-200/50 rounded-full h-1.5 mb-3 overflow-hidden">
                            <div 
                               className="bg-gradient-to-r from-orange-400 to-orange-500 h-1.5 rounded-full transition-all duration-1000 ease-out" 
                               style={{width: `${((app.invitedCount || 0) / 10) * 100}%`}}
                            ></div>
                         </div>

                         <div className="flex items-center gap-2 bg-white border border-orange-200 rounded-md px-2 py-1.5 shadow-sm group-hover:border-orange-300 transition-colors">
                            <Link size={12} className="text-orange-400 shrink-0"/>
                            <code className="flex-1 text-[11px] text-slate-500 truncate font-mono select-all">
                               https://ganwu.tech/i/{app.inviteCode}
                            </code>
                            <div className="h-3 w-[1px] bg-orange-100 mx-1"></div>
                            <button className="flex items-center gap-1 text-[11px] font-bold text-orange-600 hover:text-orange-700 whitespace-nowrap transition-colors">
                               <Copy size={11} />
                               复制
                            </button>
                         </div>
                      </div>
                      <div className="absolute -top-6 -right-6 w-20 h-20 bg-orange-200 rounded-full blur-2xl opacity-40"></div>
                    </div>
                  )}
                </div>

                {/* Action Footer */}
                <div className="p-4 border-t border-slate-100 bg-white grid grid-cols-2 gap-3">
                   <button 
                      onClick={() => setSelectedApp(app)}
                      className={`flex items-center justify-center gap-2 px-4 py-2 text-sm font-medium rounded-lg transition-colors border ${
                        isSubscribed 
                          ? 'bg-purple-50 text-purple-700 border-purple-200 hover:bg-purple-100' 
                          : 'bg-white text-slate-700 border-slate-200 hover:bg-slate-50'
                      }`}
                    >
                      {isSubscribed ? <Settings size={16} /> : <Calculator size={16} />}
                      {isSubscribed ? '管理订阅' : '查看方案'}
                    </button>
                  <button className="flex items-center justify-center gap-2 px-4 py-2 bg-indigo-600 hover:bg-indigo-700 text-white text-sm font-medium rounded-lg transition-all shadow-sm">
                    进入应用
                    <ArrowRight size={16} />
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Pricing Detail & Subscription Management Modal */}
      {selectedApp && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          <div className="absolute inset-0 bg-slate-900/60 backdrop-blur-sm" onClick={() => setSelectedApp(null)}></div>
          <div className="bg-white rounded-2xl shadow-2xl w-full max-w-4xl max-h-[90vh] overflow-y-auto relative animate-fade-in z-10 flex flex-col">
            
            {/* Header */}
            <div className="sticky top-0 bg-white border-b border-slate-100 p-6 flex items-start justify-between z-10 rounded-t-2xl">
               <div className="flex items-center gap-4">
                  <div className="w-12 h-12 bg-indigo-50 rounded-xl flex items-center justify-center text-indigo-600">
                     {getIcon(selectedApp.type)}
                  </div>
                  <div>
                     <div className="flex items-center gap-2">
                        <h3 className="text-xl font-bold text-slate-900">{selectedApp.name}</h3>
                        {currentAppSubscription && (
                           <span className="px-2 py-0.5 rounded-full bg-purple-100 text-purple-700 text-xs font-bold border border-purple-200">
                              {currentAppSubscription.planName} 生效中
                           </span>
                        )}
                     </div>
                     <p className="text-sm text-slate-500">订阅方案调整与功能费率查看</p>
                  </div>
               </div>
               <button 
                  onClick={() => setSelectedApp(null)}
                  className="p-2 hover:bg-slate-100 rounded-full text-slate-400 hover:text-slate-600 transition-colors"
               >
                  <X size={20} />
               </button>
            </div>

            <div className="p-6 md:p-8 space-y-8 flex-1">
               
               {/* Section 1: Subscription Plans (Management) */}
               {selectedApp.billing.modes.includes('subscription') && selectedApp.billing.subscriptionPlans && (
                  <div>
                     <h4 className="flex items-center gap-2 text-sm font-bold text-slate-900 uppercase tracking-wide mb-4">
                        <Gem size={16} className="text-purple-500" />
                        订阅套餐选择
                     </h4>
                     
                     <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-6">
                        {selectedApp.billing.subscriptionPlans.map((plan, idx) => {
                           const isCurrentPlan = currentAppSubscription && currentAppSubscription.planName.includes(getPeriodLabel(plan.period));
                           
                           return (
                             <div key={idx} className={`border rounded-xl p-5 hover:shadow-lg transition-all relative overflow-hidden flex flex-col ${
                                isCurrentPlan 
                                   ? 'border-purple-400 ring-2 ring-purple-100 bg-purple-50/10' 
                                   : 'border-slate-200 bg-white'
                             }`}>
                                
                                {plan.highlight && !isCurrentPlan && (
                                   <div className="absolute top-0 right-0 bg-purple-600 text-white text-[10px] font-bold px-3 py-1 rounded-bl-lg shadow-sm">
                                      {plan.highlight}
                                   </div>
                                )}
                                {isCurrentPlan && (
                                   <div className="absolute top-0 right-0 bg-emerald-500 text-white text-[10px] font-bold px-3 py-1 rounded-bl-lg shadow-sm flex items-center gap-1">
                                      <Check size={10} /> 当前方案
                                   </div>
                                )}
                                
                                <div className="mb-4">
                                   <div className="text-sm font-medium text-slate-500 mb-1">
                                      {getPeriodLabel(plan.period)}付套餐
                                   </div>
                                   <div className="flex items-baseline gap-1">
                                      <span className="text-3xl font-bold text-slate-900">{plan.currency}{plan.price}</span>
                                      <span className="text-sm text-slate-500">/{getPeriodLabel(plan.period)}</span>
                                   </div>
                                </div>

                                <div className="bg-gradient-to-br from-indigo-50 to-blue-50 rounded-lg p-3 mb-4 border border-indigo-100 flex items-center justify-between">
                                   <div>
                                      <div className="text-xs text-indigo-400 font-bold uppercase mb-0.5">每{plan.cycleName}发放积分</div>
                                      <div className="font-bold text-indigo-700 text-lg">{plan.pointsPerCycle.toLocaleString()}</div>
                                   </div>
                                   <Zap size={20} className="text-indigo-300" />
                                </div>

                                <ul className="space-y-2 mb-6 flex-1">
                                   {plan.features?.map((feature, fIdx) => (
                                      <li key={fIdx} className="flex items-start gap-2 text-sm text-slate-600">
                                         <Check size={14} className="text-green-500 mt-0.5 shrink-0" />
                                         <span>{feature}</span>
                                      </li>
                                   ))}
                                </ul>

                                <button 
                                 disabled={isCurrentPlan}
                                 className={`w-full py-2.5 rounded-lg text-sm font-medium transition-colors shadow-sm flex items-center justify-center gap-2 ${
                                    isCurrentPlan 
                                       ? 'bg-emerald-50 text-emerald-600 border border-emerald-200 cursor-default' 
                                       : plan.period === 'year' 
                                          ? 'bg-purple-600 hover:bg-purple-700 text-white' 
                                          : 'bg-slate-900 hover:bg-slate-800 text-white'
                                 }`}
                                >
                                   {isCurrentPlan ? (
                                      <>已开通，{currentAppSubscription?.endDate} 到期</>
                                   ) : (
                                      <>
                                       {currentAppSubscription ? '切换至此套餐' : '立即订阅'}
                                      </>
                                   )}
                                </button>
                             </div>
                           );
                        })}
                     </div>

                     {/* Overage Toggle Section */}
                     <div className="bg-amber-50 border border-amber-200 rounded-xl p-4 flex flex-col sm:flex-row sm:items-start gap-4">
                        <div className="mt-1">
                           <AlertTriangle className="text-amber-500" size={24} />
                        </div>
                        <div className="flex-1">
                           <div className="flex items-center justify-between mb-1">
                              <h4 className="font-bold text-amber-900 text-sm">额度用尽后开启按量付费</h4>
                              <label className="relative inline-flex items-center cursor-pointer">
                                 <input 
                                    type="checkbox" 
                                    checked={tempOverageEnabled} 
                                    onChange={(e) => handleToggleOverage(e.target.checked)} 
                                    className="sr-only peer" 
                                 />
                                 <div className="w-11 h-6 bg-slate-200 peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-amber-500"></div>
                              </label>
                           </div>
                           <p className="text-xs text-amber-800/80 leading-relaxed">
                              {tempOverageEnabled 
                                 ? '已开启：当订阅周期内的固定积分额度耗尽后，将自动从您的账户余额中按标准单价扣除费用，确保服务不中断。' 
                                 : '已关闭：当订阅周期内的固定积分额度耗尽后，服务将暂时停止，直到下个周期重置或您手动充值/升级。'}
                           </p>
                        </div>
                     </div>
                  </div>
               )}

               {/* Section 2: Rate Card (Billing Items) */}
               <div className={selectedApp.billing.modes.includes('subscription') ? 'pt-2 border-t border-slate-100' : ''}>
                  <h4 className="flex items-center gap-2 text-sm font-bold text-slate-900 uppercase tracking-wide mb-4 mt-4">
                     <Coins size={16} className="text-amber-500" />
                     功能单价表 (超出额度后)
                  </h4>
                  <div className="border border-slate-200 rounded-xl overflow-hidden shadow-sm">
                     <table className="w-full text-left text-sm">
                        <thead className="bg-slate-50 text-slate-500 font-medium border-b border-slate-200">
                           <tr>
                              <th className="px-5 py-3">功能 / 服务项</th>
                              <th className="px-5 py-3 hidden sm:table-cell">详细说明</th>
                              <th className="px-5 py-3 text-right">消耗积分</th>
                           </tr>
                        </thead>
                        <tbody className="divide-y divide-slate-100">
                           {selectedApp.billing.items.map((item) => (
                              <tr key={item.id} className="hover:bg-slate-50">
                                 <td className="px-5 py-3 font-medium text-slate-800">{item.name}</td>
                                 <td className="px-5 py-3 text-slate-500 hidden sm:table-cell">{item.description || '-'}</td>
                                 <td className="px-5 py-3 text-right">
                                    <span className="font-bold text-indigo-600">{item.cost}</span>
                                    <span className="text-slate-400 text-xs ml-1">/{item.unit}</span>
                                 </td>
                              </tr>
                           ))}
                        </tbody>
                     </table>
                  </div>
               </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

// Simple settings icon component
const Settings = ({ size = 24, className = "" }) => (
  <svg 
    xmlns="http://www.w3.org/2000/svg" 
    width={size} 
    height={size} 
    viewBox="0 0 24 24" 
    fill="none" 
    stroke="currentColor" 
    strokeWidth="2" 
    strokeLinecap="round" 
    strokeLinejoin="round" 
    className={className}
  >
    <path d="M12.22 2h-.44a2 2 0 0 0-2 2v.18a2 2 0 0 1-1 1.73l-.43.25a2 2 0 0 1-2 0l-.15-.08a2 2 0 0 0-2.73.73l-.22.38a2 2 0 0 0 .73 2.73l.15.1a2 2 0 0 1 1 1.72v.51a2 2 0 0 1-1 1.74l-.15.09a2 2 0 0 0-.73 2.73l.22.38a2 2 0 0 0 2.73.73l.15-.08a2 2 0 0 1 2 0l.43.25a2 2 0 0 1 1 1.73V20a2 2 0 0 0 2 2h.44a2 2 0 0 0 2-2v-.18a2 2 0 0 1 1-1.73l.43-.25a2 2 0 0 1 2 0l.15.08a2 2 0 0 0 2.73-.73l.22-.39a2 2 0 0 0-.73-2.73l-.15-.09a2 2 0 0 1-1-1.74v-.47a2 2 0 0 1 1-1.74l.15-.09a2 2 0 0 0 .73-2.73l-.22-.39a2 2 0 0 0-2.73-.73l-.15.08a2 2 0 0 1-2 0l-.43-.25a2 2 0 0 1-1-1.73V4a2 2 0 0 0-2-2z" />
    <circle cx="12" cy="12" r="3" />
  </svg>
);