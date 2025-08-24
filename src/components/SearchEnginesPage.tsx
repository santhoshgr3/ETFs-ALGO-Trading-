import React, { useState } from 'react';
import { 
  Search, 
  Sparkles, 
  Brain, 
  Globe, 
  Clock, 
  Star, 
  TrendingUp,
  Filter,
  Download,
  Share
} from 'lucide-react';
import { SearchEngineResult } from '../types/trading';

export function SearchEnginesPage() {
  const [query, setQuery] = useState('');
  const [results, setResults] = useState<SearchEngineResult[]>([]);
  const [selectedEngine, setSelectedEngine] = useState<'ALL' | 'GROQ' | 'PERPLEXITY' | 'WEB'>('ALL');
  const [isLoading, setIsLoading] = useState(false);

  const searchEngines = [
    { id: 'GROQ', name: 'Groq AI', icon: Brain, color: 'bg-purple-100 text-purple-800 border-purple-200' },
    { id: 'PERPLEXITY', name: 'Perplexity AI', icon: Sparkles, color: 'bg-blue-100 text-blue-800 border-blue-200' },
    { id: 'WEB', name: 'Web Search', icon: Globe, color: 'bg-green-100 text-green-800 border-green-200' }
  ];

  const handleSearch = async () => {
    if (!query.trim()) return;
    
    setIsLoading(true);
    
    // Simulate API calls to different search engines
    setTimeout(() => {
      const mockResults: SearchEngineResult[] = [
        // Groq Results
        {
          id: '1',
          title: 'ETF Market Trends Analysis - Q4 2024 Deep Dive',
          content: 'Comprehensive analysis using advanced AI models showing ETF performance patterns, with particular focus on Indian BeES ETFs. The analysis reveals strong correlation between banking sector performance and Bank BeES returns, with predictive models suggesting continued outperformance through 2025.',
          source: 'GROQ',
          url: 'https://groq.com/analysis/etf-trends-q4-2024',
          relevance: 98,
          timestamp: new Date().toISOString()
        },
        {
          id: '2',
          title: 'AI-Powered Trading Strategy for Indian ETFs',
          content: 'Machine learning algorithms analyze historical price patterns, volume trends, and market sentiment to develop optimal trading strategies for Nippon India BeES ETFs. The model incorporates real-time news sentiment and technical indicators.',
          source: 'GROQ',
          url: 'https://groq.com/research/ai-trading-strategies-indian-etfs',
          relevance: 95,
          timestamp: new Date(Date.now() - 1800000).toISOString()
        },
        
        // Perplexity Results
        {
          id: '3',
          title: 'Indian Stock Market: Technical Analysis & Future Outlook',
          content: 'Multi-dimensional analysis combining fundamental and technical factors affecting Indian equity markets. Covers sectoral rotation trends, FII/DII flows, and their impact on ETF performance. Special emphasis on banking and technology sector ETFs.',
          source: 'PERPLEXITY',
          url: 'https://perplexity.ai/search/indian-stock-market-outlook',
          relevance: 93,
          timestamp: new Date(Date.now() - 3600000).toISOString()
        },
        {
          id: '4',
          title: 'Comparative Analysis: BeES ETFs vs Index Funds',
          content: 'Detailed comparison of Nippon India BeES ETFs with traditional index funds, analyzing expense ratios, tracking error, liquidity, and tax efficiency. Includes performance metrics across different market cycles.',
          source: 'PERPLEXITY',
          url: 'https://perplexity.ai/analysis/bees-etfs-vs-index-funds',
          relevance: 91,
          timestamp: new Date(Date.now() - 5400000).toISOString()
        },
        
        // Web Results
        {
          id: '5',
          title: 'RBI Policy Impact on ETF Markets - Economic Times',
          content: 'Analysis of how Reserve Bank of India monetary policy decisions affect Exchange Traded Fund markets, particularly focusing on interest rate sensitive sectors and their corresponding ETFs.',
          source: 'WEB',
          url: 'https://economictimes.indiatimes.com/rbi-policy-etf-impact',
          relevance: 87,
          timestamp: new Date(Date.now() - 7200000).toISOString()
        },
        {
          id: '6',
          title: 'Global Market Volatility: Impact on Indian ETFs',
          content: 'Research paper examining how international market movements, particularly US Federal Reserve policies and global economic indicators, influence Indian ETF performance and investor behavior.',
          source: 'WEB',
          url: 'https://example.com/global-volatility-indian-etfs',
          relevance: 82,
          timestamp: new Date(Date.now() - 9000000).toISOString()
        }
      ];
      
      const filteredResults = selectedEngine === 'ALL' 
        ? mockResults 
        : mockResults.filter(result => result.source === selectedEngine);
      
      setResults(filteredResults);
      setIsLoading(false);
    }, 2000);
  };

  const getEngineIcon = (source: string) => {
    const engine = searchEngines.find(e => e.id === source);
    if (!engine) return Globe;
    return engine.icon;
  };

  const getEngineColor = (source: string) => {
    const engine = searchEngines.find(e => e.id === source);
    return engine?.color || 'bg-gray-100 text-gray-800 border-gray-200';
  };

  const filteredResults = selectedEngine === 'ALL' 
    ? results 
    : results.filter(result => result.source === selectedEngine);

  return (
    <div className="min-h-screen bg-gray-100">
      <div className="max-w-7xl mx-auto px-6 py-6">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900 mb-2">AI-Powered Market Research</h1>
          <p className="text-gray-600">Search across multiple AI engines for comprehensive market insights</p>
        </div>

        {/* Search Interface */}
        <div className="bg-white rounded-lg shadow-lg border border-gray-200 p-6 mb-8">
          <div className="flex flex-col space-y-4">
            {/* Search Bar */}
            <div className="relative">
              <Search className="w-6 h-6 absolute left-4 top-1/2 transform -translate-y-1/2 text-gray-400" />
              <input
                type="text"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                onKeyPress={(e) => e.key === 'Enter' && handleSearch()}
                placeholder="Ask anything about ETFs, market trends, trading strategies..."
                className="w-full pl-12 pr-4 py-4 text-lg border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              />
            </div>

            {/* Search Controls */}
            <div className="flex items-center justify-between">
              <div className="flex items-center space-x-4">
                <span className="text-sm text-gray-600">Search with:</span>
                <div className="flex space-x-2">
                  <button
                    onClick={() => setSelectedEngine('ALL')}
                    className={`px-3 py-1 text-sm font-medium rounded-full border ${
                      selectedEngine === 'ALL'
                        ? 'bg-blue-100 text-blue-800 border-blue-200'
                        : 'bg-gray-100 text-gray-600 border-gray-200 hover:bg-gray-200'
                    }`}
                  >
                    All Engines
                  </button>
                  {searchEngines.map(engine => (
                    <button
                      key={engine.id}
                      onClick={() => setSelectedEngine(engine.id as any)}
                      className={`flex items-center px-3 py-1 text-sm font-medium rounded-full border ${
                        selectedEngine === engine.id
                          ? engine.color
                          : 'bg-gray-100 text-gray-600 border-gray-200 hover:bg-gray-200'
                      }`}
                    >
                      <engine.icon className="w-4 h-4 mr-1" />
                      {engine.name}
                    </button>
                  ))}
                </div>
              </div>

              <button
                onClick={handleSearch}
                disabled={!query.trim() || isLoading}
                className="flex items-center px-6 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-blue-500 disabled:opacity-50 disabled:cursor-not-allowed"
              >
                {isLoading ? (
                  <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin mr-2" />
                ) : (
                  <Search className="w-5 h-5 mr-2" />
                )}
                {isLoading ? 'Searching...' : 'Search'}
              </button>
            </div>
          </div>
        </div>

        {/* Suggested Queries */}
        {!results.length && !isLoading && (
          <div className="bg-white rounded-lg shadow border border-gray-200 p-6 mb-8">
            <h3 className="text-lg font-semibold text-gray-900 mb-4">Suggested Searches</h3>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3">
              {[
                'Best ETF trading strategies for 2024',
                'Nippon India BeES performance analysis',
                'Impact of RBI policy on banking ETFs',
                'Technical analysis of Nifty 50 ETFs',
                'Gold ETF vs equity ETF comparison',
                'Market sentiment analysis for ETF trading'
              ].map((suggestion) => (
                <button
                  key={suggestion}
                  onClick={() => {
                    setQuery(suggestion);
                    setTimeout(handleSearch, 100);
                  }}
                  className="text-left p-3 bg-gray-50 hover:bg-blue-50 border border-gray-200 hover:border-blue-300 rounded-lg transition-colors text-sm"
                >
                  {suggestion}
                </button>
              ))}
            </div>
          </div>
        )}

        {/* Loading State */}
        {isLoading && (
          <div className="bg-white rounded-lg shadow border border-gray-200 p-12">
            <div className="text-center">
              <div className="flex justify-center space-x-4 mb-6">
                {searchEngines.map((engine, index) => (
                  <div
                    key={engine.id}
                    className="flex items-center space-x-2 p-3 bg-gray-50 rounded-lg"
                    style={{ animationDelay: `${index * 0.5}s` }}
                  >
                    <engine.icon className="w-5 h-5 text-gray-400 animate-pulse" />
                    <span className="text-sm text-gray-600">Searching {engine.name}...</span>
                  </div>
                ))}
              </div>
              <p className="text-gray-600">Aggregating results from multiple AI engines...</p>
            </div>
          </div>
        )}

        {/* Search Results */}
        {results.length > 0 && (
          <div className="space-y-6">
            {/* Results Header */}
            <div className="flex items-center justify-between">
              <div>
                <h2 className="text-xl font-semibold text-gray-900">
                  Search Results ({filteredResults.length})
                </h2>
                <p className="text-gray-600 text-sm">Found {filteredResults.length} results for "{query}"</p>
              </div>
              
              <div className="flex items-center space-x-2">
                <button className="flex items-center px-3 py-1 text-sm bg-gray-100 text-gray-600 rounded-lg hover:bg-gray-200">
                  <Filter className="w-4 h-4 mr-1" />
                  Filter
                </button>
                <button className="flex items-center px-3 py-1 text-sm bg-gray-100 text-gray-600 rounded-lg hover:bg-gray-200">
                  <Download className="w-4 h-4 mr-1" />
                  Export
                </button>
              </div>
            </div>

            {/* Results List */}
            <div className="space-y-4">
              {filteredResults.map((result) => {
                const IconComponent = getEngineIcon(result.source);
                return (
                  <div key={result.id} className="bg-white rounded-lg shadow border border-gray-200 p-6 hover:shadow-lg transition-shadow">
                    <div className="flex items-start justify-between">
                      <div className="flex-1">
                        {/* Result Header */}
                        <div className="flex items-center space-x-3 mb-3">
                          <span className={`inline-flex items-center px-2 py-1 rounded-full text-xs font-medium border ${getEngineColor(result.source)}`}>
                            <IconComponent className="w-3 h-3 mr-1" />
                            {result.source === 'GROQ' ? 'Groq AI' : 
                             result.source === 'PERPLEXITY' ? 'Perplexity' : 'Web Search'}
                          </span>
                          <div className="flex items-center space-x-2 text-xs text-gray-500">
                            <Clock className="w-3 h-3" />
                            <span>{new Date(result.timestamp).toLocaleTimeString()}</span>
                          </div>
                          <div className="flex items-center space-x-1 text-xs text-yellow-600">
                            <Star className="w-3 h-3 fill-current" />
                            <span>{result.relevance}% relevant</span>
                          </div>
                        </div>

                        {/* Result Content */}
                        <h3 className="text-lg font-semibold text-gray-900 mb-2 hover:text-blue-600 cursor-pointer">
                          {result.title}
                        </h3>
                        
                        <p className="text-gray-700 text-sm leading-relaxed mb-4">
                          {result.content}
                        </p>

                        {/* Result Footer */}
                        <div className="flex items-center justify-between">
                          <a
                            href={result.url}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="text-blue-600 hover:text-blue-800 text-sm font-medium"
                          >
                            View Source →
                          </a>
                          
                          <div className="flex items-center space-x-3">
                            <button className="flex items-center text-xs text-gray-500 hover:text-blue-600">
                              <Star className="w-3 h-3 mr-1" />
                              Save
                            </button>
                            <button className="flex items-center text-xs text-gray-500 hover:text-blue-600">
                              <Share className="w-3 h-3 mr-1" />
                              Share
                            </button>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>

            {/* Search Summary */}
            <div className="bg-blue-50 rounded-lg border border-blue-200 p-6">
              <h3 className="text-lg font-semibold text-blue-900 mb-3">Search Summary</h3>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <div className="text-center">
                  <div className="text-2xl font-bold text-blue-600 mb-1">
                    {results.filter(r => r.source === 'GROQ').length}
                  </div>
                  <div className="text-sm text-blue-800">Groq AI Results</div>
                </div>
                <div className="text-center">
                  <div className="text-2xl font-bold text-blue-600 mb-1">
                    {results.filter(r => r.source === 'PERPLEXITY').length}
                  </div>
                  <div className="text-sm text-blue-800">Perplexity Results</div>
                </div>
                <div className="text-center">
                  <div className="text-2xl font-bold text-blue-600 mb-1">
                    {Math.round(results.reduce((sum, r) => sum + r.relevance, 0) / results.length)}%
                  </div>
                  <div className="text-sm text-blue-800">Avg Relevance</div>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}