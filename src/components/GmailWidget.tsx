import React, { useState, useEffect } from 'react';
import { Mail, RefreshCw, Search, ArrowRight } from 'lucide-react';
import { googleSignIn, initAuth, getAccessToken, logout } from '../lib/firebase';
import { fetchRecentReceipts, GmailMessage } from '../lib/gmail';

export function GmailWidget() {
  const [needsAuth, setNeedsAuth] = useState(false);
  const [isLoggingIn, setIsLoggingIn] = useState(false);
  const [messages, setMessages] = useState<GmailMessage[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [isConfigMissing, setIsConfigMissing] = useState(false);

  useEffect(() => {
    // Check if config exists via simple heuristic: if initAuth completes immediately but auth is null
    const unsubscribe = initAuth(
      (user, token) => {
        setNeedsAuth(false);
        loadMessages();
      },
      () => setNeedsAuth(true)
    );
    return () => unsubscribe();
  }, []);

  const loadMessages = async () => {
    setLoading(true);
    setError(null);
    try {
      const data = await fetchRecentReceipts();
      setMessages(data);
    } catch (err: any) {
      console.error(err);
      setError('Erro ao carregar e-mails. Verifique sua conexão.');
    } finally {
      setLoading(false);
    }
  };

  const handleLogin = async () => {
    setIsLoggingIn(true);
    try {
      const result = await googleSignIn();
      if (result) {
        setNeedsAuth(false);
        loadMessages();
      }
    } catch (err: any) {
      console.error('Login failed:', err);
      // Fallback message for missing config
      if (err.message === 'Firebase config is missing') {
        setIsConfigMissing(true);
      }
    } finally {
      setIsLoggingIn(false);
    }
  };

  return (
    <div className="bg-slate-900/30 border border-slate-800 rounded-2xl p-6 flex flex-col h-full w-full">
      <div className="flex justify-between items-center mb-6">
        <div className="flex items-center gap-2">
          <Mail className="w-5 h-5 text-rose-400" />
          <h3 className="text-sm font-bold uppercase tracking-widest text-slate-400">Gmail: Análise de Faturas</h3>
        </div>
        {!needsAuth && !isConfigMissing && (
          <button onClick={loadMessages} disabled={loading} className="p-1.5 hover:bg-slate-800 rounded-md transition-colors disabled:opacity-50">
            <RefreshCw className={`w-4 h-4 text-slate-400 ${loading ? 'animate-spin' : ''}`} />
          </button>
        )}
      </div>

      {isConfigMissing ? (
        <div className="flex flex-1 flex-col items-center justify-center text-center p-4">
          <div className="w-16 h-16 bg-rose-500/10 rounded-full flex items-center justify-center mb-4">
            <Mail className="w-8 h-8 text-rose-500" />
          </div>
          <h4 className="text-white font-bold mb-2">Integração do Gmail Pendente</h4>
          <p className="text-xs text-slate-400 mb-4 max-w-[250px]">
            O sistema encontrou um erro ao provisionar os recursos da nuvem automaticamente. Você precisará configurar o Firebase e o OAuth manualmente.
          </p>
        </div>
      ) : needsAuth ? (
        <div className="flex flex-1 flex-col items-center justify-center text-center p-4">
          <div className="w-16 h-16 bg-indigo-500/10 rounded-full flex items-center justify-center mb-4 border border-indigo-500/20">
            <Search className="w-8 h-8 text-indigo-400" />
          </div>
          <h4 className="text-white font-bold mb-2 cursor-default">Faturas Automáticas</h4>
          <p className="text-xs text-slate-400 mb-6 max-w-[280px]">
            Conecte seu Gmail para permitir que a nossa IA escaneie automaticamente boletos e faturas recentes.
          </p>
          
          {/* Official Google Sign-In Button style as per guidelines */}
          <button 
            onClick={handleLogin} 
            disabled={isLoggingIn}
            className="gsi-material-button flex items-center bg-white text-slate-600 font-medium px-4 py-2.5 rounded shadow hover:bg-slate-50 transition-colors disabled:opacity-75"
          >
            <div className="mr-3 w-5 h-5 flex items-center justify-center">
              <svg version="1.1" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 48 48">
                <path fill="#EA4335" d="M24 9.5c3.54 0 6.71 1.22 9.21 3.6l6.85-6.85C35.9 2.38 30.47 0 24 0 14.62 0 6.51 5.38 2.56 13.22l7.98 6.19C12.43 13.72 17.74 9.5 24 9.5z"></path>
                <path fill="#4285F4" d="M46.98 24.55c0-1.57-.15-3.09-.38-4.55H24v9.02h12.94c-.58 2.96-2.26 5.48-4.78 7.18l7.73 6c4.51-4.18 7.09-10.36 7.09-17.65z"></path>
                <path fill="#FBBC05" d="M10.53 28.59c-.48-1.45-.76-2.99-.76-4.59s.27-3.14.76-4.59l-7.98-6.19C.92 16.46 0 20.12 0 24c0 3.88.92 7.54 2.56 10.78l7.97-6.19z"></path>
                <path fill="#34A853" d="M24 48c6.48 0 11.93-2.13 15.89-5.81l-7.73-6c-2.15 1.45-4.92 2.3-8.16 2.3-6.26 0-11.57-4.22-13.47-9.91l-7.98 6.19C6.51 42.62 14.62 48 24 48z"></path>
                <path fill="none" d="M0 0h48v48H0z"></path>
              </svg>
            </div>
            <span>{isLoggingIn ? 'Conectando...' : 'Conectar com Google'}</span>
          </button>
        </div>
      ) : (
        <div className="flex-1 flex flex-col min-h-0">
          {error && (
            <div className="bg-rose-500/10 border border-rose-500/20 text-rose-400 p-3 rounded-md text-xs mb-4">
              {error}
            </div>
          )}
          
          <div className="flex-1 overflow-y-auto pr-2 space-y-3 min-h-0">
            {messages.length === 0 && !loading && !error ? (
              <p className="text-center text-slate-500 text-xs mt-8">Nenhuma fatura encontrada nos últimos dias.</p>
            ) : (
              messages.map(msg => {
                // Parse a clean sender name if possible
                const cleanFrom = msg.from.split('<')[0].replace(/"/g, '').trim();
                
                return (
                  <div key={msg.id} className="bg-slate-900 border border-slate-800 p-3 rounded-xl hover:border-indigo-500/30 transition-colors group">
                    <div className="flex items-center justify-between mb-1.5">
                      <span className="text-[10px] uppercase font-bold text-slate-500">{cleanFrom}</span>
                      <span className="text-[9px] font-mono text-slate-600">
                        {new Date(msg.date).toLocaleDateString()}
                      </span>
                    </div>
                    <p className="text-xs font-bold text-slate-200 truncate mb-1">{msg.subject}</p>
                    <p className="text-[11px] text-slate-400 line-clamp-2 leading-relaxed">
                      {msg.snippet}
                    </p>
                    
                    <button className="mt-3 flex items-center text-[10px] font-bold text-indigo-400 hover:text-indigo-300 transition-colors opacity-0 group-hover:opacity-100 uppercase tracking-widest">
                      Visualizar Fatura <ArrowRight className="w-3 h-3 ml-1" />
                    </button>
                  </div>
                );
              })
            )}
          </div>
          
          <div className="mt-4 pt-4 border-t border-slate-800 flex justify-center">
            <button 
              onClick={logout}
              className="text-[10px] text-slate-500 hover:text-slate-300 uppercase tracking-widest font-bold"
            >
              Desconectar Conta
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
