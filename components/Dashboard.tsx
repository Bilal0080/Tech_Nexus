import React, { useState } from 'react';
import { 
  CreditCard, 
  Key, 
  Activity, 
  Plus, 
  Trash2, 
  Copy, 
  CheckCircle,
  AlertTriangle,
  Search,
  Globe,
  FileText,
  XCircle,
  Loader2,
  X,
  Terminal,
  Settings,
  Database,
  Cpu,
  Zap
} from 'lucide-react';
import { ApiKey, UserProfile } from '../types';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Cell } from 'recharts';
import CreditUsageChart from './CreditUsageChart';

const MOCK_USAGE_DATA = [
  { name: 'Mon', tokens: 4000 },
  { name: 'Tue', tokens: 3000 },
  { name: 'Wed', tokens: 2000 },
  { name: 'Thu', tokens: 2780 },
  { name: 'Fri', tokens: 1890 },
  { name: 'Sat', tokens: 2390 },
  { name: 'Sun', tokens: 3490 },
];

interface Deployment {
  id: string;
  projectName: string;
  environment: 'Production' | 'Staging' | 'Development';
  status: 'Success' | 'In Progress' | 'Failed';
  timestamp: string;
  url?: string;
  logs: string[];
  configuration: Record<string, string>;
  envVariables: Record<string, string>;
}

const MOCK_DEPLOYMENTS: Deployment[] = [
  { 
    id: 'dep_5', 
    projectName: 'AI-Spec-Driven', 
    environment: 'Development', 
    status: 'In Progress', 
    timestamp: 'Just now', 
    logs: [
      '[INFO] Initializing AI Specification Driver...',
      '[INFO] Parsing natural language requirements...',
      '[INFO] Generating React component structure...',
      '[INFO] Analyzing dependency graph...',
      '[WARN] High token usage detected for speculative decoding',
      '[INFO] Optimization routines running...'
    ],
    configuration: {
      'Framework': 'React 19',
      'AI Model': 'Gemini 2.5 Flash',
      'Builder Type': 'Spec-Driven',
      'Region': 'West US 3'
    },
    envVariables: {
      'GEMINI_API_KEY': '****************',
      'FEATURE_FLAG_BETA': 'true',
      'MAX_TOKENS': '8192'
    }
  },
  { 
    id: 'dep_1', 
    projectName: 'TechNexus-Portfolio', 
    environment: 'Production', 
    status: 'Success', 
    timestamp: '2 mins ago', 
    url: 'https://technexus.azurewebsites.net',
    logs: [
      '[INFO] Starting build process...',
      '[INFO] Pulling latest from main branch',
      '[INFO] Installing dependencies (npm install)...',
      '[SUCCESS] Dependencies installed',
      '[INFO] Running build script...',
      '[SUCCESS] Build completed in 45s',
      '[INFO] Deploying to Azure App Service...',
      '[SUCCESS] Deployment verified'
    ],
    configuration: {
      'Node Version': '18.x',
      'Instance Size': 'Standard_B1s',
      'Region': 'East US'
    },
    envVariables: {
      'DATABASE_URL': 'postgres://user:pass@host:5432/db',
      'NODE_ENV': 'production'
    }
  },
  { 
    id: 'dep_2', 
    projectName: 'Client-Portal-API', 
    environment: 'Staging', 
    status: 'In Progress', 
    timestamp: '15 mins ago',
    logs: [
      '[INFO] Triggered by commit a4f2b1',
      '[INFO] Running unit tests...',
      '[INFO] Test Suite 1 passed',
      '[INFO] Test Suite 2 passed',
      '[INFO] Building Docker image...',
      '[INFO] Pushing to Azure Container Registry...'
    ],
    configuration: {
      'Runtime': 'Python 3.11',
      'Container Registry': 'acr-technexus',
      'Region': 'East US'
    },
    envVariables: {
      'API_SECRET': '****************',
      'DEBUG_MODE': 'true'
    }
  },
  { 
    id: 'dep_3', 
    projectName: 'Legacy-Auth-Service', 
    environment: 'Production', 
    status: 'Failed', 
    timestamp: '1 hour ago',
    logs: [
      '[INFO] Starting deployment...',
      '[INFO] Verifying health checks...',
      '[ERROR] Health check failed at /healthz',
      '[ERROR] Connection timeout to database',
      '[FATAL] Deployment rolled back automatically'
    ],
    configuration: {
      'Runtime': '.NET 6',
      'Instance Count': '2',
      'Region': 'North Europe'
    },
    envVariables: {
      'AUTH_PROVIDER': 'AzureAD',
      'DB_CONNECTION_STRING': 'Server=tcp:myserver...'
    }
  },
  { 
    id: 'dep_4', 
    projectName: 'AI-Agent-Worker', 
    environment: 'Development', 
    status: 'Success', 
    timestamp: '3 hours ago', 
    url: 'https://dev-worker.azurewebsites.net',
    logs: [
      '[INFO] Worker process started',
      '[INFO] Connected to Message Queue',
      '[INFO] Listening for jobs...'
    ],
    configuration: {
      'Runtime': 'Node.js 20',
      'Queue Type': 'Azure Service Bus',
      'Region': 'West US'
    },
    envVariables: {
      'QUEUE_NAME': 'jobs-dev',
      'CONCURRENCY': '5'
    }
  },
];

const MOCK_FUNCTION_DEPLOYMENTS = [
  {
    id: 'func_1',
    name: 'resize-image-processor',
    trigger: 'Blob Storage',
    status: 'Success',
    timestamp: '5 mins ago',
    region: 'East US',
    url: '#'
  },
  {
    id: 'func_2',
    name: 'nightly-data-sync',
    trigger: 'Timer (0 0 * * *)',
    status: 'Running',
    timestamp: 'Now',
    region: 'West US 2',
    url: '#'
  },
  {
    id: 'func_3',
    name: 'payment-webhook-v2',
    trigger: 'HTTP Request',
    status: 'Failed',
    timestamp: '1 hour ago',
    region: 'North Europe',
    url: '#'
  },
  {
    id: 'func_4',
    name: 'log-stream-analyzer',
    trigger: 'Event Hub',
    status: 'Success',
    timestamp: '2 days ago',
    region: 'East US',
    url: '#'
  }
];

interface DashboardProps {
    isDarkMode: boolean;
}

const Dashboard: React.FC<DashboardProps> = ({ isDarkMode }) => {
  const [user] = useState<UserProfile>({
    name: "Alex Developer",
    email: "alex@example.com",
    avatarUrl: "https://picsum.photos/100/100",
    azureCredits: 14250.00,
    plan: 'Enterprise'
  });

  const [apiKeys, setApiKeys] = useState<ApiKey[]>([
    { id: 'key_1', name: 'Production App', key: 'sk-proj-xxxxxxxxxxxxxxxx', created: '2023-10-15', status: 'active' },
    { id: 'key_2', name: 'Dev Testing', key: 'sk-proj-yyyyyyyyyyyyyyyy', created: '2023-11-02', status: 'active' }
  ]);

  const [searchTerm, setSearchTerm] = useState('');
  const [showCopyToast, setShowCopyToast] = useState(false);
  const [selectedDeployment, setSelectedDeployment] = useState<Deployment | null>(null);

  const handleCreateKey = () => {
    const newKey: ApiKey = {
      id: `key_${Date.now()}`,
      name: `New Key ${apiKeys.length + 1}`,
      key: `sk-proj-${Math.random().toString(36).substring(7)}...`,
      created: new Date().toISOString().split('T')[0],
      status: 'active'
    };
    setApiKeys([...apiKeys, newKey]);
  };

  const handleDeleteKey = (id: string) => {
    setApiKeys(apiKeys.filter(k => k.id !== id));
  };

  const handleCopy = () => {
    setShowCopyToast(true);
    setTimeout(() => setShowCopyToast(false), 2000);
  };

  const filteredKeys = apiKeys.filter(k => 
    k.name.toLowerCase().includes(searchTerm.toLowerCase()) || 
    k.key.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const getStatusColor = (status: string) => {
    switch (status) {
        case 'Success': return 'text-emerald-600 bg-emerald-50 border-emerald-200 dark:bg-emerald-900/20 dark:border-emerald-900/50 dark:text-emerald-400';
        case 'In Progress': 
        case 'Running':
            return 'text-blue-600 bg-blue-50 border-blue-200 dark:bg-blue-900/20 dark:border-blue-900/50 dark:text-blue-400';
        case 'Failed': return 'text-red-600 bg-red-50 border-red-200 dark:bg-red-900/20 dark:border-red-900/50 dark:text-red-400';
        default: return 'text-slate-600 bg-slate-50 border-slate-200';
    }
  };

  const getStatusIcon = (status: string) => {
    switch (status) {
        case 'Success': return <CheckCircle className="w-3.5 h-3.5" />;
        case 'In Progress': 
        case 'Running':
            return <Loader2 className="w-3.5 h-3.5 animate-spin" />;
        case 'Failed': return <XCircle className="w-3.5 h-3.5" />;
        default: return null;
    }
  };

  return (
    <div className="p-6 max-w-7xl mx-auto space-y-8 animate-fade-in">
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-8">
        <div>
          <h1 className="text-3xl font-bold text-slate-900 dark:text-white mb-2">Client Portal</h1>
          <p className="text-slate-600 dark:text-slate-400">Manage your subscription, credits, and AI resources.</p>
        </div>
        <div className="flex items-center space-x-4 bg-white dark:bg-slate-800 p-3 rounded-lg border border-slate-200 dark:border-slate-700 mt-4 md:mt-0 shadow-sm dark:shadow-none">
          <img src={user.avatarUrl} alt="Profile" className="w-10 h-10 rounded-full border-2 border-azure-400" />
          <div>
            <p className="text-sm font-semibold text-slate-900 dark:text-white">{user.name}</p>
            <span className="text-xs text-azure-600 dark:text-azure-400 font-medium px-2 py-0.5 bg-azure-50 dark:bg-azure-500/10 rounded-full border border-azure-200 dark:border-azure-500/20">
              {user.plan} Plan
            </span>
          </div>
        </div>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {/* Azure Credits */}
        <div className="bg-white dark:bg-slate-800/50 p-6 rounded-xl border border-slate-200 dark:border-slate-700 backdrop-blur-sm hover:border-azure-500/50 transition-colors shadow-sm dark:shadow-none">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-slate-600 dark:text-slate-400 font-medium">Microsoft Azure Credits</h3>
            <CreditCard className="text-azure-500 dark:text-azure-400 w-6 h-6" />
          </div>
          <p className="text-3xl font-bold text-slate-900 dark:text-white">${user.azureCredits.toLocaleString()}</p>
          <div className="mt-4 w-full bg-slate-200 dark:bg-slate-700 h-2 rounded-full overflow-hidden">
            <div className="bg-azure-500 h-full w-[75%] rounded-full"></div>
          </div>
          <p className="text-xs text-slate-500 mt-2">75% of monthly allocation used</p>
        </div>

        {/* Active Keys */}
        <div className="bg-white dark:bg-slate-800/50 p-6 rounded-xl border border-slate-200 dark:border-slate-700 backdrop-blur-sm hover:border-emerald-500/50 transition-colors shadow-sm dark:shadow-none">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-slate-600 dark:text-slate-400 font-medium">Active API Keys</h3>
            <Key className="text-emerald-500 dark:text-emerald-400 w-6 h-6" />
          </div>
          <p className="text-3xl font-bold text-slate-900 dark:text-white">{apiKeys.length}</p>
          <p className="text-xs text-emerald-600 dark:text-emerald-400 mt-2 flex items-center">
            <CheckCircle className="w-3 h-3 mr-1" /> All systems operational
          </p>
        </div>

        {/* Token Usage */}
        <div className="bg-white dark:bg-slate-800/50 p-6 rounded-xl border border-slate-200 dark:border-slate-700 backdrop-blur-sm hover:border-purple-500/50 transition-colors shadow-sm dark:shadow-none">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-slate-600 dark:text-slate-400 font-medium">Token Usage (24h)</h3>
            <Activity className="text-purple-500 dark:text-purple-400 w-6 h-6" />
          </div>
          <p className="text-3xl font-bold text-slate-900 dark:text-white">124k</p>
          <p className="text-xs text-orange-600 dark:text-orange-400 mt-2 flex items-center">
            <AlertTriangle className="w-3 h-3 mr-1" /> Near limit for standard tier
          </p>
        </div>
      </div>

      {/* Analytics Charts */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {/* Token Consumption Chart */}
        <div className="bg-white dark:bg-slate-800 p-6 rounded-xl border border-slate-200 dark:border-slate-700 shadow-sm dark:shadow-none h-full">
          <h3 className="text-lg font-semibold text-slate-900 dark:text-white mb-6">Token Consumption</h3>
          <div className="h-64 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={MOCK_USAGE_DATA}>
                <CartesianGrid strokeDasharray="3 3" stroke={isDarkMode ? "#334155" : "#e2e8f0"} />
                <XAxis dataKey="name" stroke={isDarkMode ? "#94a3b8" : "#64748b"} />
                <YAxis stroke={isDarkMode ? "#94a3b8" : "#64748b"} />
                <Tooltip 
                  contentStyle={{ 
                    backgroundColor: isDarkMode ? '#1e293b' : '#ffffff', 
                    borderColor: isDarkMode ? '#334155' : '#e2e8f0', 
                    color: isDarkMode ? '#fff' : '#0f172a' 
                  }}
                />
                <Bar dataKey="tokens" fill="#0078D4" radius={[4, 4, 0, 0]}>
                  {MOCK_USAGE_DATA.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry.tokens > 3000 ? '#0078D4' : '#005BA1'} />
                  ))}
                </Bar>
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Credit Usage Chart */}
        <CreditUsageChart isDarkMode={isDarkMode} />
      </div>

      {/* Key Management - Full Width */}
      <div className="w-full bg-white dark:bg-slate-800 p-6 rounded-xl border border-slate-200 dark:border-slate-700 shadow-sm dark:shadow-none">
        <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center mb-6 gap-4">
          <h3 className="text-lg font-semibold text-slate-900 dark:text-white">API Key Management</h3>
          <div className="flex items-center gap-3 w-full sm:w-auto">
            <div className="relative flex-1 sm:w-64">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
                <input 
                    type="text" 
                    placeholder="Search by name or key..." 
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                    className="w-full bg-slate-50 dark:bg-slate-900/50 border border-slate-200 dark:border-slate-700 rounded-lg pl-9 pr-4 py-1.5 text-sm text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-azure-500 placeholder:text-slate-400"
                />
            </div>
            <button 
                onClick={handleCreateKey}
                className="flex items-center px-3 py-1.5 bg-azure-500 hover:bg-azure-600 dark:hover:bg-azure-400 text-white rounded-lg text-sm transition-colors whitespace-nowrap"
            >
                <Plus className="w-4 h-4 mr-1" /> Create Key
            </button>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {filteredKeys.map((k) => (
            <div key={k.id} className="bg-slate-50 dark:bg-slate-900/50 p-4 rounded-lg border border-slate-200 dark:border-slate-700 flex justify-between items-center">
              <div className="overflow-hidden">
                <p className="text-slate-900 dark:text-white font-medium text-sm truncate">{k.name}</p>
                <p className="text-slate-500 text-xs font-mono mt-1 truncate">{k.key}</p>
              </div>
              <div className="flex items-center space-x-2 flex-shrink-0">
                <button 
                  onClick={handleCopy}
                  className="p-2 text-slate-400 hover:text-slate-900 dark:hover:text-white hover:bg-slate-200 dark:hover:bg-slate-700 rounded-lg transition-colors relative"
                >
                  <Copy className="w-4 h-4" />
                  {showCopyToast && (
                    <span className="absolute -top-8 left-1/2 -translate-x-1/2 bg-black text-white text-xs px-2 py-1 rounded">Copied!</span>
                  )}
                </button>
                <button 
                  onClick={() => handleDeleteKey(k.id)}
                  className="p-2 text-slate-400 hover:text-red-500 dark:hover:text-red-400 hover:bg-red-50 dark:hover:bg-red-400/10 rounded-lg transition-colors"
                >
                  <Trash2 className="w-4 h-4" />
                </button>
              </div>
            </div>
          ))}
          {filteredKeys.length === 0 && (
            <div className="col-span-1 md:col-span-2">
               <p className="text-slate-500 text-center py-4">
                 {apiKeys.length === 0 ? "No active keys. Create one to get started." : "No keys found matching your search."}
               </p>
            </div>
          )}
        </div>
      </div>

      {/* Deployment Status - Full Width */}
      <div className="w-full bg-white dark:bg-slate-800 p-6 rounded-xl border border-slate-200 dark:border-slate-700 shadow-sm dark:shadow-none">
          <h3 className="text-lg font-semibold text-slate-900 dark:text-white mb-6">Recent Deployments</h3>
          <div className="overflow-x-auto">
             <table className="w-full text-left border-collapse">
                <thead>
                    <tr className="border-b border-slate-200 dark:border-slate-700 text-xs font-semibold text-slate-500 uppercase tracking-wider">
                        <th className="pb-3 pl-2">Project</th>
                        <th className="pb-3">Environment</th>
                        <th className="pb-3">Status</th>
                        <th className="pb-3">Time</th>
                        <th className="pb-3 text-right pr-2">Actions</th>
                    </tr>
                </thead>
                <tbody className="divide-y divide-slate-100 dark:divide-slate-700/50">
                    {MOCK_DEPLOYMENTS.map((dep) => (
                        <tr 
                            key={dep.id} 
                            onClick={() => setSelectedDeployment(dep)}
                            className="group hover:bg-slate-50 dark:hover:bg-slate-700/30 transition-colors cursor-pointer"
                        >
                            <td className="py-4 pl-2 font-medium text-slate-900 dark:text-white">{dep.projectName}</td>
                            <td className="py-4 text-slate-600 dark:text-slate-400 text-sm">{dep.environment}</td>
                            <td className="py-4">
                                <span className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-medium border ${getStatusColor(dep.status)}`}>
                                    {getStatusIcon(dep.status)} {dep.status}
                                </span>
                            </td>
                            <td className="py-4 text-slate-500 dark:text-slate-500 text-sm">{dep.timestamp}</td>
                            <td className="py-4 text-right pr-2">
                                <div className="flex items-center justify-end gap-2">
                                    {dep.url && (
                                        <a 
                                            href={dep.url} 
                                            target="_blank" 
                                            rel="noopener noreferrer" 
                                            onClick={(e) => e.stopPropagation()}
                                            className="p-2 text-slate-400 hover:text-azure-600 dark:hover:text-azure-400 transition-colors" 
                                            title="View Live Site"
                                        >
                                            <Globe className="w-4 h-4" />
                                        </a>
                                    )}
                                    <button 
                                        className="p-2 text-slate-400 hover:text-slate-900 dark:hover:text-white transition-colors" 
                                        title="View Details"
                                    >
                                        <FileText className="w-4 h-4" />
                                    </button>
                                </div>
                            </td>
                        </tr>
                    ))}
                </tbody>
             </table>
          </div>
      </div>

      {/* Azure Function Deployments - Full Width */}
      <div className="w-full bg-white dark:bg-slate-800 p-6 rounded-xl border border-slate-200 dark:border-slate-700 shadow-sm dark:shadow-none">
          <h3 className="text-lg font-semibold text-slate-900 dark:text-white mb-6 flex items-center gap-2">
            <Zap className="w-5 h-5 text-yellow-500" /> Azure Function Deployments
          </h3>
          <div className="overflow-x-auto">
             <table className="w-full text-left border-collapse">
                <thead>
                    <tr className="border-b border-slate-200 dark:border-slate-700 text-xs font-semibold text-slate-500 uppercase tracking-wider">
                        <th className="pb-3 pl-2">Function App</th>
                        <th className="pb-3">Trigger Type</th>
                        <th className="pb-3">Region</th>
                        <th className="pb-3">Status</th>
                        <th className="pb-3">Last Executed</th>
                        <th className="pb-3 text-right pr-2">Portal</th>
                    </tr>
                </thead>
                <tbody className="divide-y divide-slate-100 dark:divide-slate-700/50">
                    {MOCK_FUNCTION_DEPLOYMENTS.map((func) => (
                        <tr 
                            key={func.id} 
                            className="group hover:bg-slate-50 dark:hover:bg-slate-700/30 transition-colors"
                        >
                            <td className="py-4 pl-2 font-medium text-slate-900 dark:text-white flex items-center gap-2">
                                <Terminal className="w-4 h-4 text-slate-400" />
                                {func.name}
                            </td>
                            <td className="py-4 text-slate-600 dark:text-slate-400 text-sm">{func.trigger}</td>
                            <td className="py-4 text-slate-600 dark:text-slate-400 text-sm">{func.region}</td>
                            <td className="py-4">
                                <span className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-medium border ${getStatusColor(func.status)}`}>
                                    {getStatusIcon(func.status)} {func.status}
                                </span>
                            </td>
                            <td className="py-4 text-slate-500 dark:text-slate-500 text-sm">{func.timestamp}</td>
                            <td className="py-4 text-right pr-2">
                                <a 
                                    href={func.url} 
                                    target="_blank" 
                                    rel="noopener noreferrer" 
                                    className="inline-flex items-center justify-center p-2 text-azure-600 hover:text-azure-700 dark:text-azure-400 dark:hover:text-azure-300 transition-colors"
                                    title="Open in Azure Portal"
                                >
                                    <Globe className="w-4 h-4" />
                                </a>
                            </td>
                        </tr>
                    ))}
                </tbody>
             </table>
          </div>
      </div>

      {/* Deployment Modal */}
      {selectedDeployment && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/50 backdrop-blur-sm animate-fade-in">
          <div className="bg-white dark:bg-slate-900 w-full max-w-4xl rounded-2xl shadow-2xl border border-slate-200 dark:border-slate-700 overflow-hidden flex flex-col max-h-[90vh]">
            {/* Modal Header */}
            <div className="flex items-center justify-between p-6 border-b border-slate-200 dark:border-slate-800 bg-slate-50/50 dark:bg-slate-900/50">
               <div>
                  <h3 className="text-xl font-bold text-slate-900 dark:text-white flex items-center gap-3">
                    {selectedDeployment.projectName}
                    <span className={`inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-xs font-medium border ${getStatusColor(selectedDeployment.status)}`}>
                        {getStatusIcon(selectedDeployment.status)} {selectedDeployment.status}
                    </span>
                  </h3>
                  <p className="text-sm text-slate-500 dark:text-slate-400 mt-1 flex items-center gap-2">
                    <Globe className="w-3 h-3" /> {selectedDeployment.environment} Environment
                  </p>
               </div>
               <button 
                onClick={() => setSelectedDeployment(null)}
                className="p-2 hover:bg-slate-200 dark:hover:bg-slate-800 rounded-lg transition-colors text-slate-500 dark:text-slate-400"
               >
                 <X className="w-5 h-5" />
               </button>
            </div>

            {/* Modal Content - Scrollable */}
            <div className="overflow-y-auto p-6 space-y-8">
              
              {/* Configuration Grid */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-4">
                   <h4 className="text-sm font-semibold text-slate-900 dark:text-white uppercase tracking-wider flex items-center gap-2">
                     <Settings className="w-4 h-4 text-azure-500" /> Configuration
                   </h4>
                   <div className="bg-slate-50 dark:bg-slate-800/50 rounded-xl p-4 border border-slate-200 dark:border-slate-700">
                      <div className="space-y-3">
                        {Object.entries(selectedDeployment.configuration).map(([key, value]) => (
                          <div key={key} className="flex justify-between items-center text-sm">
                            <span className="text-slate-500 dark:text-slate-400">{key}</span>
                            <span className="font-medium text-slate-900 dark:text-white">{value}</span>
                          </div>
                        ))}
                      </div>
                   </div>
                </div>

                <div className="space-y-4">
                   <h4 className="text-sm font-semibold text-slate-900 dark:text-white uppercase tracking-wider flex items-center gap-2">
                     <Database className="w-4 h-4 text-purple-500" /> Environment Variables
                   </h4>
                   <div className="bg-slate-50 dark:bg-slate-800/50 rounded-xl p-4 border border-slate-200 dark:border-slate-700">
                      <div className="space-y-3">
                        {Object.entries(selectedDeployment.envVariables).map(([key, value]) => (
                          <div key={key} className="flex justify-between items-center text-sm">
                            <span className="text-slate-500 dark:text-slate-400 font-mono text-xs">{key}</span>
                            <span className="font-mono text-xs bg-slate-200 dark:bg-slate-700 px-2 py-0.5 rounded text-slate-700 dark:text-slate-300">{value}</span>
                          </div>
                        ))}
                      </div>
                   </div>
                </div>
              </div>

              {/* Logs Terminal */}
              <div className="space-y-4">
                 <h4 className="text-sm font-semibold text-slate-900 dark:text-white uppercase tracking-wider flex items-center gap-2">
                    <Terminal className="w-4 h-4 text-emerald-500" /> Build Logs
                 </h4>
                 <div className="bg-slate-950 rounded-xl p-4 border border-slate-800 font-mono text-sm h-64 overflow-y-auto shadow-inner custom-scrollbar">
                    {selectedDeployment.logs.map((log, index) => {
                      let colorClass = "text-slate-300";
                      if (log.includes("[ERROR]") || log.includes("[FATAL]")) colorClass = "text-red-400";
                      else if (log.includes("[SUCCESS]")) colorClass = "text-emerald-400";
                      else if (log.includes("[WARN]")) colorClass = "text-orange-400";

                      return (
                        <div key={index} className={`${colorClass} mb-1 whitespace-pre-wrap`}>
                          <span className="opacity-50 select-none mr-2">$</span>
                          {log}
                        </div>
                      );
                    })}
                    <div className="animate-pulse text-slate-500 mt-2">_</div>
                 </div>
              </div>
            </div>

            {/* Modal Footer */}
            <div className="p-4 border-t border-slate-200 dark:border-slate-800 bg-slate-50/50 dark:bg-slate-900/50 flex justify-end gap-3">
               <button 
                 onClick={() => setSelectedDeployment(null)}
                 className="px-4 py-2 text-slate-600 dark:text-slate-400 hover:bg-slate-200 dark:hover:bg-slate-800 rounded-lg text-sm font-medium transition-colors"
               >
                 Close
               </button>
               {selectedDeployment.url && (
                 <a 
                   href={selectedDeployment.url}
                   target="_blank"
                   rel="noopener noreferrer"
                   className="px-4 py-2 bg-azure-500 hover:bg-azure-600 text-white rounded-lg text-sm font-medium transition-colors flex items-center gap-2 shadow-lg shadow-azure-500/20"
                 >
                   View Live App <Globe className="w-4 h-4" />
                 </a>
               )}
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default Dashboard;