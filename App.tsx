import React, { useState } from 'react';
import { SearchBar } from './components/SearchBar';
import { ResultsView } from './components/ResultsView';
import { Login } from './components/Login';
import { fetchProductAnalysis } from './services/geminiService';
import { SearchState } from './types';
import { TrendingUp, Zap, LogOut } from 'lucide-react';

const App: React.FC = () => {
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [searchState, setSearchState] = useState<SearchState>({
    status: 'idle',
    data: null,
    error: null,
  });

  const handleSearch = async (query: string) => {
    // Scroll to top for a fresh view whenever a search (manual or alternative click) starts
    window.scrollTo({ top: 0, behavior: 'smooth' });
    
    setSearchState({ status: 'loading', data: null, error: null });
    try {
      const result = await fetchProductAnalysis(query);
      setSearchState({ status: 'success', data: result, error: null });
    } catch (err: any) {
      setSearchState({ 
        status: 'error', 
        data: null, 
        error: err.message || "Failed to analyze product. Please try again." 
      });
    }
  };

  const handleLogout = () => {
    setIsAuthenticated(false);
    setSearchState({ status: 'idle', data: null, error: null });
  };

  if (!isAuthenticated) {
    return <Login onLogin={() => setIsAuthenticated(true)} />;
  }

  return (
    <div className="min-h-screen flex flex-col">
      {/* Navbar */}
      <nav className="bg-white border-b border-gray-200 sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between h-16 items-center">
            <div className="flex items-center gap-2 cursor-pointer" onClick={() => window.location.reload()}>
              <div className="bg-indigo-600 p-2 rounded-lg">
                <TrendingUp className="h-5 w-5 text-white" />
              </div>
              <span className="text-xl font-bold text-gray-900 tracking-tight">PriceSage</span>
            </div>
            <div className="hidden md:flex items-center gap-6 text-sm font-medium text-gray-500">
                <a href="#" className="hover:text-indigo-600 transition-colors">How it works</a>
                <a href="#" className="hover:text-indigo-600 transition-colors">Alerts</a>
                <div className="h-4 w-px bg-gray-300"></div>
                <button 
                  onClick={handleLogout}
                  className="text-gray-900 hover:text-red-600 flex items-center gap-1"
                >
                  <LogOut className="h-4 w-4" /> Sign Out
                </button>
            </div>
          </div>
        </div>
      </nav>

      {/* Main Content */}
      <main className="flex-grow w-full px-4 sm:px-6 lg:px-8 py-8 md:py-12 bg-gray-50/50">
        
        {/* Search Hero */}
        <div className={`transition-all duration-500 ease-in-out ${searchState.status === 'success' ? 'mb-8' : 'min-h-[60vh] flex flex-col justify-center items-center'}`}>
          
          {searchState.status !== 'success' && (
             <div className="text-center mb-10 max-w-2xl mx-auto space-y-4">
                <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-indigo-50 border border-indigo-100 text-indigo-600 text-xs font-semibold uppercase tracking-wide mb-2">
                    <Zap className="h-3 w-3" /> AI-Powered Analysis
                </div>
                <h1 className="text-4xl md:text-5xl font-bold text-gray-900 tracking-tight">
                  Stop overpaying for tech.
                </h1>
                <p className="text-lg text-gray-600">
                  Instantly compare prices across major retailers and get AI-backed predictions on when to buy.
                </p>
             </div>
          )}

          <SearchBar onSearch={handleSearch} isLoading={searchState.status === 'loading'} />
          
          {/* Quick suggestions when idle */}
          {searchState.status === 'idle' && (
            <div className="mt-8 flex flex-wrap justify-center gap-3">
               {['AirPods Max', 'PlayStation 5', 'Nintendo Switch OLED', 'Dell XPS 13'].map(term => (
                   <button 
                    key={term}
                    onClick={() => handleSearch(term)}
                    className="px-4 py-2 bg-white border border-gray-200 rounded-full text-sm text-gray-600 hover:border-indigo-300 hover:text-indigo-600 transition-all shadow-sm"
                   >
                    {term}
                   </button>
               ))}
            </div>
          )}
        </div>

        {/* Content Area */}
        {searchState.status === 'loading' && (
          <div className="max-w-4xl mx-auto mt-12 text-center">
             <div className="inline-block relative w-20 h-20 mb-6">
                <div className="absolute top-0 left-0 w-full h-full border-4 border-indigo-100 rounded-full"></div>
                <div className="absolute top-0 left-0 w-full h-full border-4 border-indigo-600 rounded-full border-t-transparent animate-spin"></div>
             </div>
             <p className="text-gray-500 font-medium">Scanning retailers & analyzing price trends...</p>
          </div>
        )}

        {searchState.status === 'error' && (
          <div className="max-w-xl mx-auto mt-8 bg-red-50 border border-red-100 rounded-2xl p-6 text-center text-red-800">
            <p className="font-semibold">Oops! Something went wrong.</p>
            <p className="text-sm mt-1 opacity-80">{searchState.error}</p>
          </div>
        )}

        {searchState.status === 'success' && searchState.data && (
          <ResultsView data={searchState.data} onSearch={handleSearch} />
        )}

      </main>

      {/* Footer */}
      <footer className="bg-white border-t border-gray-200 mt-auto">
        <div className="max-w-7xl mx-auto px-4 py-8 flex flex-col md:flex-row justify-between items-center text-sm text-gray-500">
          <p>© 2025 PriceSage AI. Demo Application.</p>
          <div className="flex gap-4 mt-4 md:mt-0">
            <a href="#" className="hover:text-gray-900">Privacy</a>
            <a href="#" className="hover:text-gray-900">Terms</a>
            <a href="#" className="hover:text-gray-900">API</a>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default App;