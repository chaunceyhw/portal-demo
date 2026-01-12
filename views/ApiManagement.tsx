
import React, { useState, useMemo } from 'react';
import { ApiKey, ApiModule } from '../types';
import { 
  Plus, Copy, Trash2, AlertCircle, Book, Key, 
  Check, ChevronDown, ChevronRight, Server, 
  MessageSquare, Image as ImageIcon, BarChart3, Search,
  X, Edit3, ArrowLeft, Save, Filter, Shield, Layers
} from 'lucide-react';

// Mock Data for API Catalog
const API_CATALOG: ApiModule[] = [
  {
    id: 'mod_gen_ai',
    name: '通用生成 (LLM) 模块',
    icon: 'message',
    description: '核心语言模型服务，支持文本生成、对话、摘要与翻译。',
    endpoints: [
      { id: 'ep_chat', method: 'POST', path: '/v1/chat/completions', name: 'Chat Completions', description: '与模型进行多轮对话交互', cost: '1 积分 / 1k token' },
      { id: 'ep_embed', method: 'POST', path: '/v1/embeddings', name: 'Embeddings', description: '获取文本的向量表示', cost: '0.1 积分 / 1k token' },
      { id: 'ep_models', method: 'GET', path: '/v1/models', name: 'List Models', description: '获取可用模型列表', cost: '免费' },
    ]
  },
  {
    id: 'mod_image',
    name: '图像处理模块',
    icon: 'image',
    description: '基于 Flux 与 Stable Diffusion 的图像生成与编辑服务。',
    endpoints: [
      { id: 'ep_txt2img', method: 'POST', path: '/v1/images/generations', name: 'Text to Image', description: '根据文本提示词生成图像', cost: '50 积分 / 张' },
      { id: 'ep_img_edit', method: 'POST', path: '/v1/images/edits', name: 'Image Edit', description: '基于遮罩的图像修改与重绘', cost: '60 积分 / 张' },
      { id: 'ep_img_var', method: 'POST', path: '/v1/images/variations', name: 'Image Variations', description: '生成图像变体', cost: '45 积分 / 张' },
    ]
  },
  {
    id: 'mod_analysis',
    name: '数据分析模块',
    icon: 'chart',
    description: '智能数据洞察，支持 CSV/Excel 分析与图表生成。',
    endpoints: [
      { id: 'ep_analyze', method: 'POST', path: '/v1/analysis/structured', name: 'Structured Analysis', description: '上传结构化数据并获取分析报告', cost: '100 积分 / 次' },
      { id: 'ep_chart', method: 'POST', path: '/v1/analysis/chart', name: 'Chart Gen', description: '生成统计图表配置', cost: '20 积分 / 次' },
    ]
  },
  {
    id: 'mod_customer',
    name: '客服机器人模块',
    icon: 'server',
    description: '专用于微信生态的自动化客服接管接口。',
    endpoints: [
      { id: 'ep_wx_reply', method: 'POST', path: '/v1/wechat/reply', name: 'Auto Reply', description: '生成符合客服话术规范的回复', cost: '2 积分 / 次' },
      { id: 'ep_wx_menu', method: 'GET', path: '/v1/wechat/menu', name: 'Get Menu', description: '获取当前菜单配置', cost: '免费' },
    ]
  }
];

export const ApiManagement: React.FC = () => {
  const [activeTab, setActiveTab] = useState<'keys' | 'docs'>('keys');
  const [viewMode, setViewMode] = useState<'list' | 'editor'>('list');
  
  // Editor State
  const [editorId, setEditorId] = useState<string | null>(null); // null means creating new
  const [keyName, setKeyName] = useState('');
  const [selectedPermissions, setSelectedPermissions] = useState<string[]>([]);
  const [searchQuery, setSearchQuery] = useState('');
  const [expandedModules, setExpandedModules] = useState<string[]>([]);

  const [keys, setKeys] = useState<ApiKey[]>([
    {
      id: '1',
      name: 'Default Prod Key',
      prefix: 'sk-ganwu...',
      permissions: ['mod_gen_ai', 'ep_txt2img'],
      status: 'active',
      lastUsed: '2 分钟前',
      createdAt: '2023-10-24'
    },
    {
      id: '2',
      name: 'Read-Only Analysis',
      prefix: 'sk-ganwu...',
      permissions: ['ep_analyze'],
      status: 'active',
      lastUsed: '5 天前',
      createdAt: '2023-11-01'
    }
  ]);

  // Helper to get filtered catalog based on search
  const filteredCatalog = useMemo(() => {
    if (!searchQuery) return API_CATALOG;
    const lowerQ = searchQuery.toLowerCase();
    
    return API_CATALOG.map(mod => {
      const modMatches = mod.name.toLowerCase().includes(lowerQ) || mod.id.includes(lowerQ);
      const matchingEndpoints = mod.endpoints.filter(ep => 
        ep.name.toLowerCase().includes(lowerQ) || 
        ep.path.toLowerCase().includes(lowerQ) ||
        ep.id.includes(lowerQ)
      );

      if (modMatches || matchingEndpoints.length > 0) {
        return {
          ...mod,
          endpoints: modMatches ? mod.endpoints : matchingEndpoints
        };
      }
      return null;
    }).filter(Boolean) as ApiModule[];
  }, [searchQuery]);

  // Actions
  const handleCreate = () => {
    setEditorId(null);
    setKeyName('');
    setSelectedPermissions(['mod_gen_ai']); // Default permission
    setExpandedModules(API_CATALOG.map(m => m.id)); // Expand all for better visibility
    setSearchQuery('');
    setViewMode('editor');
  };

  const handleEdit = (key: ApiKey) => {
    setEditorId(key.id);
    setKeyName(key.name);
    setSelectedPermissions([...key.permissions]);
    setExpandedModules(API_CATALOG.map(m => m.id));
    setSearchQuery('');
    setViewMode('editor');
  };

  const handleSave = () => {
    if (!keyName.trim()) {
      alert('请输入密钥名称');
      return;
    }

    if (editorId) {
      // Update existing
      setKeys(prev => prev.map(k => k.id === editorId ? {
        ...k,
        name: keyName,
        permissions: selectedPermissions
      } : k));
    } else {
      // Create new
      const newKey: ApiKey = {
        id: Date.now().toString(),
        name: keyName,
        prefix: 'sk-ganwu...',
        permissions: selectedPermissions,
        status: 'active',
        lastUsed: '未使用',
        createdAt: new Date().toISOString().split('T')[0]
      };
      setKeys([newKey, ...keys]);
    }
    setViewMode('list');
  };

  const togglePermission = (id: string) => {
    setSelectedPermissions(prev => 
      prev.includes(id) ? prev.filter(p => p !== id) : [...prev, id]
    );
  };

  const toggleModulePermissions = (module: ApiModule, shouldSelect: boolean) => {
    if (shouldSelect) {
      const allIds = [module.id, ...module.endpoints.map(e => e.id)];
      setSelectedPermissions(prev => Array.from(new Set([...prev, ...allIds])));
    } else {
      const allIds = [module.id, ...module.endpoints.map(e => e.id)];
      setSelectedPermissions(prev => prev.filter(p => !allIds.includes(p)));
    }
  };

  const toggleModuleExpand = (id: string) => {
    setExpandedModules(prev => 
      prev.includes(id) ? prev.filter(m => m !== id) : [...prev, id]
    );
  };

  const getMethodColor = (method: string) => {
    switch (method) {
      case 'GET': return 'text-blue-600 bg-blue-50 border-blue-200';
      case 'POST': return 'text-green-600 bg-green-50 border-green-200';
      case 'DELETE': return 'text-red-600 bg-red-50 border-red-200';
      case 'PUT': return 'text-orange-600 bg-orange-50 border-orange-200';
      default: return 'text-slate-600 bg-slate-50 border-slate-200';
    }
  };

  const getModuleIcon = (iconName: string) => {
     switch(iconName) {
         case 'message': return <MessageSquare size={18} />;
         case 'image': return <ImageIcon size={18} />;
         case 'chart': return <BarChart3 size={18} />;
         default: return <Server size={18} />;
     }
  };

  // Render Functions
  const renderListMode = () => (
    <div className="animate-fade-in space-y-6">
      <div className="flex justify-between items-center bg-indigo-50 p-4 rounded-xl border border-indigo-100">
         <div className="flex items-start gap-3">
            <AlertCircle className="text-indigo-600 mt-0.5" size={20} />
            <div className="text-sm text-indigo-900">
               <p className="font-semibold">密钥安全最佳实践</p>
               <p className="text-indigo-700 mt-1">
                  请根据业务需求按模块分配权限。例如：仅图像生成的业务不应拥有文本生成的权限。
               </p>
            </div>
         </div>
         <button 
            onClick={handleCreate}
            className="shrink-0 flex items-center gap-2 px-4 py-2 bg-indigo-600 text-white rounded-lg text-sm font-medium hover:bg-indigo-700 transition-colors shadow-sm"
          >
            <Plus size={18} />
            新建模块化密钥
         </button>
      </div>

      <div className="bg-white border border-slate-200 rounded-xl overflow-hidden shadow-sm">
        <div className="overflow-x-auto">
          <table className="w-full text-left text-sm">
            <thead className="bg-slate-50 text-slate-500 font-medium border-b border-slate-200">
              <tr>
                <th className="px-6 py-4">密钥名称 / 标识</th>
                <th className="px-6 py-4">授权模块 (Modules)</th>
                <th className="px-6 py-4">状态</th>
                <th className="px-6 py-4">最后使用</th>
                <th className="px-6 py-4 text-right">操作</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {keys.map((key) => {
                // permission summary logic
                const summary = API_CATALOG.map(m => {
                  const hasModule = key.permissions.includes(m.id);
                  const eps = m.endpoints.filter(e => key.permissions.includes(e.id));
                  if(hasModule || eps.length === m.endpoints.length) return m.name.replace('模块', '');
                  if(eps.length > 0) return `${m.name.replace('模块', '')} (${eps.length})`;
                  return null;
                }).filter(Boolean).join(', ');

                return (
                  <tr key={key.id} className="hover:bg-slate-50 transition-colors">
                    <td className="px-6 py-4">
                      <div className="font-semibold text-slate-900">{key.name}</div>
                      <div className="flex items-center gap-2 mt-1">
                        <code className="bg-slate-100 px-2 py-0.5 rounded text-xs text-slate-600 font-mono border border-slate-200">
                          {key.prefix}******
                        </code>
                        <button className="text-slate-400 hover:text-indigo-600" title="复制完整密钥">
                          <Copy size={14} />
                        </button>
                      </div>
                    </td>
                    <td className="px-6 py-4 max-w-xs truncate" title={summary || '无权限'}>
                      {summary ? (
                        <div className="flex flex-wrap gap-1">
                           {summary.split(', ').map((s, i) => (
                             <span key={i} className="px-2 py-0.5 bg-blue-50 border border-blue-100 rounded text-xs text-blue-700">{s}</span>
                           ))}
                        </div>
                      ) : <span className="text-slate-400">无权限</span>}
                    </td>
                    <td className="px-6 py-4">
                      {key.status === 'active' ? (
                        <span className="inline-flex items-center gap-1.5 text-green-700 bg-green-50 px-2 py-1 rounded-md text-xs font-medium">
                          <span className="w-1.5 h-1.5 bg-green-500 rounded-full"></span>
                          正常
                        </span>
                      ) : (
                        <span className="inline-flex items-center gap-1.5 text-slate-500 bg-slate-100 px-2 py-1 rounded-md text-xs font-medium">
                           <span className="w-1.5 h-1.5 bg-slate-400 rounded-full"></span>
                           已撤销
                        </span>
                      )}
                    </td>
                    <td className="px-6 py-4 text-slate-600">
                      {key.lastUsed}
                    </td>
                    <td className="px-6 py-4 text-right">
                      <div className="flex justify-end gap-2">
                        <button 
                           onClick={() => handleEdit(key)}
                           className="text-slate-400 hover:text-indigo-600 transition-colors p-2 hover:bg-indigo-50 rounded-lg"
                           title="编辑"
                        >
                          <Edit3 size={18} />
                        </button>
                        <button 
                           onClick={() => setKeys(keys.filter(k => k.id !== key.id))}
                           className="text-slate-400 hover:text-red-600 transition-colors p-2 hover:bg-red-50 rounded-lg"
                           title="删除"
                        >
                          <Trash2 size={18} />
                        </button>
                      </div>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );

  const renderEditorMode = () => (
    <div className="animate-fade-in flex flex-col h-full space-y-6">
      {/* Editor Header */}
      <div className="flex items-center justify-between">
         <div className="flex items-center gap-4">
            <button 
               onClick={() => setViewMode('list')}
               className="p-2 hover:bg-slate-100 rounded-lg text-slate-500 hover:text-slate-800 transition-colors"
            >
               <ArrowLeft size={20} />
            </button>
            <div>
               <h2 className="text-2xl font-bold text-slate-900">
                  {editorId ? '编辑 API 密钥' : '创建新密钥'}
               </h2>
               <p className="text-sm text-slate-500">
                  配置密钥的名称与模块访问权限。
               </p>
            </div>
         </div>
         <div className="flex gap-3">
            <button 
               onClick={() => setViewMode('list')}
               className="px-4 py-2 border border-slate-200 text-slate-600 font-medium rounded-lg hover:bg-slate-50 text-sm"
            >
               取消
            </button>
            <button 
               onClick={handleSave}
               className="px-4 py-2 bg-indigo-600 text-white font-medium rounded-lg hover:bg-indigo-700 shadow-sm flex items-center gap-2 text-sm"
            >
               <Save size={16} />
               保存配置
            </button>
         </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 items-start">
         {/* Left Column: Basic Info */}
         <div className="lg:col-span-1 space-y-6">
            <div className="bg-white p-6 rounded-xl border border-slate-200 shadow-sm">
               <h3 className="font-semibold text-slate-900 mb-4 flex items-center gap-2">
                  <Key size={18} className="text-slate-400" />
                  基本信息
               </h3>
               <div className="space-y-4">
                  <div>
                     <label className="block text-sm font-medium text-slate-700 mb-1">密钥名称</label>
                     <input 
                        type="text" 
                        value={keyName}
                        onChange={(e) => setKeyName(e.target.value)}
                        placeholder="例如: 生产环境 - 聊天应用" 
                        className="w-full px-3 py-2 border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent text-sm"
                     />
                  </div>
                  <div>
                     <label className="block text-sm font-medium text-slate-700 mb-1">权限概览</label>
                     <div className="bg-slate-50 rounded-lg p-3 text-sm text-slate-600 border border-slate-100 min-h-[80px]">
                        {selectedPermissions.length === 0 ? (
                           <span className="text-slate-400 italic">未选择任何权限...</span>
                        ) : (
                           <div className="space-y-2">
                              <div className="flex justify-between text-xs text-slate-500 mb-1">
                                 <span>已选端点/模块:</span>
                                 <span className="font-bold text-indigo-600">{selectedPermissions.length}</span>
                              </div>
                              <div className="flex flex-wrap gap-1">
                                 {selectedPermissions.slice(0, 5).map(p => (
                                    <span key={p} className="px-1.5 py-0.5 bg-white border border-slate-200 rounded text-[10px] text-slate-500 truncate max-w-[100px]">
                                       {p}
                                    </span>
                                 ))}
                                 {selectedPermissions.length > 5 && (
                                    <span className="px-1.5 py-0.5 bg-indigo-50 text-indigo-600 text-[10px] rounded">
                                       +{selectedPermissions.length - 5} 更多
                                    </span>
                                 )}
                              </div>
                           </div>
                        )}
                     </div>
                  </div>
               </div>
            </div>

            <div className="bg-indigo-50 p-4 rounded-xl border border-indigo-100">
               <div className="flex gap-3">
                  <Shield size={20} className="text-indigo-600 shrink-0" />
                  <div className="text-xs text-indigo-900 leading-relaxed">
                     <p className="font-bold mb-1">模块化权限管理</p>
                     建议仅勾选应用必须的业务模块。例如，如果您只开发聊天机器人，请只勾选“通用生成 (LLM) 模块”。
                  </div>
               </div>
            </div>
         </div>

         {/* Right Column: Permission Tree */}
         <div className="lg:col-span-2 bg-white rounded-xl border border-slate-200 shadow-sm flex flex-col h-[600px]">
            <div className="p-4 border-b border-slate-100 flex items-center justify-between gap-4">
               <h3 className="font-semibold text-slate-900 flex items-center gap-2">
                  <Layers size={18} className="text-slate-400" />
                  接口模块权限配置
               </h3>
               <div className="relative flex-1 max-w-sm">
                  <Search size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
                  <input 
                     type="text"
                     value={searchQuery}
                     onChange={(e) => setSearchQuery(e.target.value)} 
                     placeholder="搜索接口名称、路径或模块..." 
                     className="w-full pl-9 pr-4 py-2 bg-slate-50 border border-slate-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:bg-white transition-all"
                  />
               </div>
            </div>

            <div className="flex-1 overflow-y-auto p-2">
               {filteredCatalog.length === 0 ? (
                  <div className="flex flex-col items-center justify-center h-full text-slate-400">
                     <Filter size={32} className="mb-2 opacity-50" />
                     <p className="text-sm">未找到匹配的接口模块</p>
                  </div>
               ) : (
                  <div className="space-y-3">
                     {filteredCatalog.map(module => {
                        const isExpanded = expandedModules.includes(module.id) || searchQuery.length > 0;
                        const moduleEndpoints = module.endpoints.map(e => e.id);
                        const selectedInModule = moduleEndpoints.filter(id => selectedPermissions.includes(id));
                        const isAllSelected = selectedInModule.length === moduleEndpoints.length;
                        const isPartial = selectedInModule.length > 0 && !isAllSelected;

                        return (
                           <div key={module.id} className="border border-slate-200 rounded-lg overflow-hidden">
                              <div className="bg-slate-50 px-4 py-3 flex items-center justify-between hover:bg-slate-100 transition-colors">
                                 <div className="flex items-center gap-3 flex-1">
                                    <button onClick={() => toggleModuleExpand(module.id)} className="text-slate-400 hover:text-indigo-600">
                                       {isExpanded ? <ChevronDown size={18} /> : <ChevronRight size={18} />}
                                    </button>
                                    <div 
                                       className="w-5 h-5 rounded border bg-white flex items-center justify-center cursor-pointer transition-colors border-slate-300 hover:border-indigo-400"
                                       onClick={() => toggleModulePermissions(module, !isAllSelected)}
                                    >
                                       {isAllSelected && <Check size={14} className="text-indigo-600" />}
                                       {isPartial && <div className="w-2.5 h-2.5 bg-indigo-500 rounded-sm" />}
                                    </div>
                                    <div className="flex items-center gap-2 select-none" onClick={() => toggleModuleExpand(module.id)}>
                                       <span className="text-slate-500">{getModuleIcon(module.icon)}</span>
                                       <span className="font-semibold text-slate-800 text-sm">{module.name}</span>
                                    </div>
                                 </div>
                                 <span className="text-xs text-slate-400 bg-white px-2 py-0.5 rounded border border-slate-200">
                                    {selectedInModule.length} / {moduleEndpoints.length}
                                 </span>
                              </div>

                              {isExpanded && (
                                 <div className="divide-y divide-slate-50 bg-white">
                                    {module.endpoints.map(ep => {
                                       const isSelected = selectedPermissions.includes(ep.id);
                                       return (
                                          <div 
                                             key={ep.id} 
                                             className={`px-4 py-3 flex items-start gap-3 cursor-pointer hover:bg-slate-50 transition-colors ${isSelected ? 'bg-indigo-50/30' : ''}`}
                                             onClick={() => togglePermission(ep.id)}
                                          >
                                             <div className="mt-0.5">
                                                <div className={`w-4 h-4 rounded border flex items-center justify-center transition-colors ${isSelected ? 'bg-indigo-600 border-indigo-600' : 'bg-white border-slate-300'}`}>
                                                   {isSelected && <Check size={10} className="text-white" />}
                                                </div>
                                             </div>
                                             <div className="flex-1 min-w-0">
                                                <div className="flex items-center justify-between mb-1">
                                                   <span className={`text-sm font-medium ${isSelected ? 'text-indigo-900' : 'text-slate-700'}`}>
                                                      {ep.name}
                                                   </span>
                                                   <span className={`text-[10px] font-bold px-1.5 py-0.5 rounded border ${getMethodColor(ep.method)}`}>
                                                      {ep.method}
                                                   </span>
                                                </div>
                                                <div className="flex items-center gap-2 mb-1">
                                                   <code className="text-xs text-slate-500 font-mono bg-slate-100 px-1.5 py-0.5 rounded border border-slate-200 truncate">
                                                      {ep.path}
                                                   </code>
                                                </div>
                                                <div className="flex justify-between items-center">
                                                   <p className="text-xs text-slate-400 truncate pr-4">{ep.description}</p>
                                                   <span className="text-xs text-slate-400 whitespace-nowrap">{ep.cost}</span>
                                                </div>
                                             </div>
                                          </div>
                                       );
                                    })}
                                 </div>
                              )}
                           </div>
                        );
                     })}
                  </div>
               )}
            </div>
         </div>
      </div>
    </div>
  );

  return (
    <div className="space-y-6 relative h-full">
      {/* Top Nav for Key/Docs */}
      <div className={`${viewMode === 'editor' ? 'hidden' : 'flex'} flex-col sm:flex-row sm:items-center justify-between gap-4`}>
        <div>
          <h2 className="text-2xl font-bold text-slate-900">API 密钥与模块管理</h2>
          <p className="text-slate-500 text-sm mt-1">
            查看接口文档清单，管理您的访问密钥与应用授权。
          </p>
        </div>
        <div className="flex bg-white p-1 rounded-lg border border-slate-200 shadow-sm">
           <button 
             onClick={() => setActiveTab('keys')}
             className={`px-4 py-1.5 text-sm font-medium rounded-md transition-all ${activeTab === 'keys' ? 'bg-indigo-50 text-indigo-700 shadow-sm' : 'text-slate-600 hover:text-slate-900'}`}
           >
             <div className="flex items-center gap-2">
                <Key size={16} /> 我的密钥
             </div>
           </button>
           <button 
             onClick={() => setActiveTab('docs')}
             className={`px-4 py-1.5 text-sm font-medium rounded-md transition-all ${activeTab === 'docs' ? 'bg-indigo-50 text-indigo-700 shadow-sm' : 'text-slate-600 hover:text-slate-900'}`}
           >
             <div className="flex items-center gap-2">
                <Book size={16} /> 接口清单
             </div>
           </button>
        </div>
      </div>

      {viewMode === 'list' && activeTab === 'keys' && renderListMode()}
      
      {viewMode === 'editor' && renderEditorMode()}

      {/* Docs Tab - Only show in list mode */}
      {viewMode === 'list' && activeTab === 'docs' && (
        <div className="animate-fade-in grid grid-cols-1 gap-6">
           <div className="bg-white border border-slate-200 rounded-xl p-6 shadow-sm">
              <div className="flex items-center gap-2 mb-4">
                 <Search className="text-slate-400" size={20} />
                 <input 
                    type="text" 
                    placeholder="搜索 API 接口..." 
                    className="flex-1 border-none outline-none text-sm text-slate-600 placeholder:text-slate-400"
                 />
              </div>
              <div className="h-[1px] bg-slate-100 w-full mb-6"></div>

              <div className="space-y-8">
                 {API_CATALOG.map(module => (
                    <div key={module.id}>
                       <div className="flex items-center gap-2 mb-3">
                          <div className="p-1.5 bg-indigo-100 text-indigo-600 rounded-lg">
                             {getModuleIcon(module.icon)}
                          </div>
                          <h3 className="text-lg font-bold text-slate-900">{module.name}</h3>
                          <span className="text-xs text-slate-500 bg-slate-100 px-2 py-0.5 rounded-full">{module.id}</span>
                       </div>
                       <p className="text-sm text-slate-500 mb-4">{module.description}</p>
                       
                       <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                          {module.endpoints.map(ep => (
                             <div key={ep.id} className="border border-slate-200 rounded-lg p-4 hover:border-indigo-200 hover:shadow-sm transition-all bg-slate-50/50">
                                <div className="flex justify-between items-start mb-2">
                                   <div className="font-semibold text-slate-800 text-sm">{ep.name}</div>
                                   <span className="text-xs font-mono text-slate-500">{ep.cost}</span>
                                </div>
                                <div className="flex items-center gap-2 mb-2">
                                   <span className={`text-[10px] font-bold px-1.5 py-0.5 rounded border ${getMethodColor(ep.method)}`}>
                                      {ep.method}
                                   </span>
                                   <code className="text-xs text-slate-600 bg-white px-1 py-0.5 rounded border border-slate-200 flex-1 truncate">
                                      {ep.path}
                                   </code>
                                </div>
                                <p className="text-xs text-slate-500 line-clamp-2">
                                   {ep.description}
                                </p>
                             </div>
                          ))}
                       </div>
                    </div>
                 ))}
              </div>
           </div>
        </div>
      )}
    </div>
  );
};
