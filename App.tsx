
import React, { useState, useEffect } from 'react';
import { Layout, Store, MessageSquare, Plus, Settings, ExternalLink, RefreshCw } from 'lucide-react';
import { Business, Product, ChatMessage } from './types';

// Components
const SidebarItem: React.FC<{ icon: React.ReactNode; label: string; active?: boolean; onClick: () => void }> = ({ icon, label, active, onClick }) => (
  <button
    onClick={onClick}
    className={`w-full flex items-center space-x-3 px-4 py-3 rounded-lg transition-colors ${
      active ? 'bg-indigo-600 text-white' : 'text-slate-600 hover:bg-slate-100'
    }`}
  >
    {icon}
    <span className="font-medium">{label}</span>
  </button>
);

const App: React.FC = () => {
  const [activeTab, setActiveTab] = useState<'overview' | 'products' | 'messages' | 'settings'>('overview');
  const [business, setBusiness] = useState<Business | null>(null);
  const [products, setProducts] = useState<Product[]>([]);
  const [messages, setMessages] = useState<ChatMessage[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  // Mock initial data load - In production this calls the Neon DB via the Backend
  useEffect(() => {
    const fetchData = async () => {
      setIsLoading(true);
      // Simulate API call
      setTimeout(() => {
        setBusiness({
          id: 'b1',
          name: 'Mama Ntilie Tech Shop',
          whatsapp_number: '+254712345678',
          webhook_verify_token: 'mtaa_secret_2024',
          created_at: new Date().toISOString()
        });
        setProducts([
          { id: 'p1', business_id: 'b1', name: 'USB-C Cable', description: 'Fast charging cable 2m', price: 450, currency: 'KES', stock_status: 'in_stock' },
          { id: 'p2', business_id: 'b1', name: 'Wireless Mouse', description: 'Ergonomic mouse', price: 1200, currency: 'KES', stock_status: 'in_stock' }
        ]);
        setMessages([
          { id: 'm1', sender_number: '+254700000001', text: 'Uko na mouse?', response: 'Eeh, tuko nazo! Wireless mouse ni KES 1,200 pekee. Karibu!', language: 'Sheng', timestamp: new Date().toISOString(), trace_id: 'tr-001' }
        ]);
        setIsLoading(false);
      }, 1000);
    };
    fetchData();
  }, []);

  if (isLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-slate-50">
        <RefreshCw className="w-8 h-8 text-indigo-600 animate-spin" />
      </div>
    );
  }

  return (
    <div className="flex min-h-screen bg-slate-50">
      {/* Sidebar */}
      <aside className="w-64 bg-white border-r border-slate-200 p-6 hidden md:block">
        <div className="flex items-center space-x-2 mb-8">
          <div className="bg-indigo-600 p-2 rounded-lg">
            <Layout className="text-white w-6 h-6" />
          </div>
          <span className="text-xl font-bold text-slate-900">MtaaBot</span>
        </div>
        
        <nav className="space-y-2">
          <SidebarItem icon={<Store size={20} />} label="Overview" active={activeTab === 'overview'} onClick={() => setActiveTab('overview')} />
          <SidebarItem icon={<Plus size={20} />} label="Products" active={activeTab === 'products'} onClick={() => setActiveTab('products')} />
          <SidebarItem icon={<MessageSquare size={20} />} label="Messages" active={activeTab === 'messages'} onClick={() => setActiveTab('messages')} />
          <SidebarItem icon={<Settings size={20} />} label="Settings" active={activeTab === 'settings'} onClick={() => setActiveTab('settings')} />
        </nav>

        <div className="mt-auto pt-10">
          <div className="bg-indigo-50 p-4 rounded-xl">
            <p className="text-xs font-semibold text-indigo-600 uppercase tracking-wider mb-2">WhatsApp Status</p>
            <div className="flex items-center text-green-600 text-sm font-medium">
              <div className="w-2 h-2 bg-green-500 rounded-full mr-2 animate-pulse"></div>
              Active & Connected
            </div>
          </div>
        </div>
      </aside>

      {/* Main Content */}
      <main className="flex-1 overflow-y-auto p-4 md:p-8">
        <header className="flex justify-between items-center mb-8">
          <div>
            <h1 className="text-2xl font-bold text-slate-900">{business?.name}</h1>
            <p className="text-slate-500">MtaaBot Management Dashboard</p>
          </div>
          <button className="bg-indigo-600 text-white px-4 py-2 rounded-lg flex items-center space-x-2 hover:bg-indigo-700 transition">
            <Plus size={18} />
            <span>New Product</span>
          </button>
        </header>

        {activeTab === 'overview' && (
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm">
              <h3 className="text-slate-500 text-sm font-medium mb-1">Total Products</h3>
              <p className="text-3xl font-bold text-slate-900">{products.length}</p>
            </div>
            <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm">
              <h3 className="text-slate-500 text-sm font-medium mb-1">Inbound Messages</h3>
              <p className="text-3xl font-bold text-slate-900">{messages.length}</p>
            </div>
            <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm">
              <h3 className="text-slate-500 text-sm font-medium mb-1">Response Rate</h3>
              <p className="text-3xl font-bold text-slate-900">100%</p>
            </div>

            <div className="md:col-span-3 bg-white p-6 rounded-2xl border border-slate-200 shadow-sm">
              <h3 className="text-lg font-bold text-slate-900 mb-4">Webhook Details</h3>
              <div className="bg-slate-50 p-4 rounded-lg border border-slate-100 flex items-center justify-between">
                <code className="text-sm text-indigo-600 break-all">
                  https://mtaabot-api.cyclic.app/webhook/{business?.id}
                </code>
                <button 
                  onClick={() => navigator.clipboard.writeText(`https://mtaabot-api.cyclic.app/webhook/${business?.id}`)}
                  className="text-slate-400 hover:text-slate-600 px-3 py-1 border rounded-md text-xs font-medium"
                >
                  Copy URL
                </button>
              </div>
              <p className="mt-2 text-xs text-slate-500">Use this URL in Meta Developer Dashboard for Webhook Configuration.</p>
            </div>
          </div>
        )}

        {activeTab === 'products' && (
          <div className="bg-white rounded-2xl border border-slate-200 overflow-hidden">
            <table className="w-full text-left">
              <thead className="bg-slate-50 border-b border-slate-200">
                <tr>
                  <th className="px-6 py-4 text-sm font-semibold text-slate-700">Name</th>
                  <th className="px-6 py-4 text-sm font-semibold text-slate-700">Price</th>
                  <th className="px-6 py-4 text-sm font-semibold text-slate-700">Status</th>
                  <th className="px-6 py-4 text-sm font-semibold text-slate-700">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {products.map(p => (
                  <tr key={p.id} className="hover:bg-slate-50 transition">
                    <td className="px-6 py-4">
                      <div className="font-medium text-slate-900">{p.name}</div>
                      <div className="text-xs text-slate-500">{p.description}</div>
                    </td>
                    <td className="px-6 py-4 text-slate-600">{p.currency} {p.price}</td>
                    <td className="px-6 py-4">
                      <span className={`px-2 py-1 rounded-full text-xs font-medium ${
                        p.stock_status === 'in_stock' ? 'bg-green-100 text-green-700' : 'bg-red-100 text-red-700'
                      }`}>
                        {p.stock_status.replace('_', ' ')}
                      </span>
                    </td>
                    <td className="px-6 py-4">
                      <button className="text-indigo-600 hover:text-indigo-800 font-medium text-sm">Edit</button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}

        {activeTab === 'messages' && (
          <div className="space-y-4">
            {messages.map(m => (
              <div key={m.id} className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm">
                <div className="flex justify-between items-start mb-4">
                  <div>
                    <span className="text-sm font-bold text-slate-900">{m.sender_number}</span>
                    <span className="mx-2 text-slate-300">•</span>
                    <span className="text-xs text-slate-500">{new Date(m.timestamp).toLocaleString()}</span>
                  </div>
                  <span className="bg-slate-100 text-slate-600 px-2 py-0.5 rounded text-[10px] font-mono">{m.trace_id}</span>
                </div>
                <div className="space-y-3">
                  <div className="flex items-start space-x-3">
                    <div className="bg-slate-100 p-2 rounded-lg mt-1">
                      <MessageSquare size={14} className="text-slate-400" />
                    </div>
                    <div className="bg-slate-100 p-3 rounded-tr-xl rounded-br-xl rounded-bl-xl text-sm text-slate-700 flex-1">
                      {m.text}
                    </div>
                  </div>
                  <div className="flex items-start space-x-3 justify-end">
                    <div className="bg-indigo-600 p-3 rounded-tl-xl rounded-br-xl rounded-bl-xl text-sm text-white flex-1 text-right">
                      {m.response}
                    </div>
                    <div className="bg-indigo-600 p-2 rounded-lg mt-1">
                      <Store size={14} className="text-white" />
                    </div>
                  </div>
                </div>
                <div className="mt-4 pt-4 border-t border-slate-100 flex justify-between items-center">
                  <span className="text-xs font-medium text-indigo-600 px-2 py-1 bg-indigo-50 rounded">Detected: {m.language}</span>
                  <button className="text-slate-400 hover:text-slate-600 text-xs flex items-center space-x-1">
                    <ExternalLink size={12} />
                    <span>View Trace in Grafana</span>
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}
      </main>
    </div>
  );
};

export default App;
