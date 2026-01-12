
import React from 'react';
import { ShoppingCart, CheckCircle, Clock, Plus, ArrowRight } from 'lucide-react';
import { User } from '../types';

interface OverviewProps {
  user: User;
  onNavigate: (view: string) => void;
}

export const Overview: React.FC<OverviewProps> = ({ user, onNavigate }) => {
  return (
    <div className="space-y-6 animate-fade-in">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-slate-900">欢迎回来, {user.name}</h1>
          <p className="text-slate-500 mt-1">这是您今天的服务概览。</p>
        </div>
        <div className="flex items-center gap-3">
           <button 
             onClick={() => onNavigate('billing')}
             className="px-4 py-2 bg-white border border-slate-200 text-slate-700 rounded-lg text-sm font-medium hover:bg-slate-50 transition-colors shadow-sm"
           >
             积分记录
           </button>
           <button 
             onClick={() => onNavigate('billing')}
             className="px-4 py-2 bg-indigo-600 text-white rounded-lg text-sm font-medium hover:bg-indigo-700 transition-colors shadow-sm flex items-center gap-2"
           >
             <Plus size={16} />
             充值积分
           </button>
        </div>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="bg-white p-6 rounded-xl border border-slate-200 shadow-sm flex items-center justify-between">
          <div>
            <p className="text-sm font-medium text-slate-500">账户余额 (积分)</p>
            <p className="text-3xl font-bold text-slate-900 mt-2">{user.balance.toLocaleString()}</p>
          </div>
          <div className="w-12 h-12 bg-blue-50 rounded-full flex items-center justify-center">
            <ShoppingCart className="text-blue-600" size={24} />
          </div>
        </div>
        <div className="bg-white p-6 rounded-xl border border-slate-200 shadow-sm flex items-center justify-between">
          <div>
            <p className="text-sm font-medium text-slate-500">本月消耗 (积分)</p>
            <p className="text-3xl font-bold text-slate-900 mt-2">1,240</p>
          </div>
          <div className="w-12 h-12 bg-emerald-50 rounded-full flex items-center justify-center">
            <CheckCircle className="text-emerald-600" size={24} />
          </div>
        </div>
        <div className="bg-white p-6 rounded-xl border border-slate-200 shadow-sm flex items-center justify-between">
          <div>
            <p className="text-sm font-medium text-slate-500">活跃应用</p>
            <p className="text-3xl font-bold text-slate-900 mt-2">2</p>
          </div>
          <div className="w-12 h-12 bg-amber-50 rounded-full flex items-center justify-center">
            <Clock className="text-amber-600" size={24} />
          </div>
        </div>
      </div>

      {/* Management Access */}
      <div className="bg-gradient-to-r from-slate-800 to-slate-900 rounded-2xl p-8 text-white shadow-lg relative overflow-hidden">
        <div className="relative z-10">
          <h2 className="text-2xl font-bold mb-2">应用管理控制台</h2>
          <p className="text-slate-300 max-w-lg mb-6">
            查看您已接入的智能应用状态、配置计费规则以及获取调用密钥。
          </p>
          <button 
            onClick={() => onNavigate('apps')}
            className="px-5 py-2.5 bg-white text-slate-900 rounded-lg font-semibold hover:bg-slate-100 transition-colors inline-flex items-center gap-2"
          >
            管理我的应用
            <ArrowRight size={18} />
          </button>
        </div>
        {/* Decorative elements */}
        <div className="absolute top-0 right-0 -mt-10 -mr-10 w-64 h-64 bg-indigo-500 opacity-20 rounded-full blur-3xl"></div>
        <div className="absolute bottom-0 right-20 -mb-10 w-40 h-40 bg-blue-500 opacity-20 rounded-full blur-2xl"></div>
      </div>
    </div>
  );
};
