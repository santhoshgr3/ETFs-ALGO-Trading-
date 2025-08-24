import React, { useState, useEffect } from 'react';
import { 
  Newspaper, 
  TrendingUp, 
  TrendingDown, 
  AlertCircle, 
  Clock, 
  Search,
  Filter,
  Bookmark,
  Share,
  ExternalLink
} from 'lucide-react';
import { NewsItem, SearchEngineResult } from '../types/trading';

export function NewsAnalysisPage() {
  const [news, setNews] = useState<NewsItem[]>([]);
  const [searchResults, setSearchResults] = useState<SearchEngineResult[]>([]);
  const [selectedCategory, setSelectedCategory] = useState<string>('ALL');
  const [selectedSentiment, setSelectedSentiment] = useState<string>('ALL');
  const [searchQuery, setSearchQuery] = useState('');
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    generateMockNews();
    generateSearchResults();
  }, []);

  const generateMockNews = () => {
    const mockNews: NewsItem[] = [
      {
        id: '1',
        headline: 'RBI Maintains Repo Rate at 6.5%, Focus on Inflation Management',
        summary: 'The Reserve Bank of India kept the benchmark repo rate unchanged for the sixth consecutive meeting, citing concerns over inflation and global economic uncertainty.',
        source: 'Economic Times',
        publishedAt: new Date().toISOString(),
        sentiment: 'NEUTRAL',
        relevanceScore: 95,
        category: 'ECONOMY',
        impact: 'HIGH'
      },
      {
        id: '2',
        headline: 'Nifty 50 Breaks Above 18,500 Resistance, Banking Stocks Lead Rally',
        summary: 'Indian equity markets surged as banking stocks outperformed, with HDFC Bank and ICICI Bank gaining over 3% each.',
        source: 'Moneycontrol',
        publishedAt: new Date(Date.now() - 3600000).toISOString(),
        sentiment: 'POSITIVE',
        relevanceScore: 88,
        category: 'MARKET',
        impact: 'HIGH'
      },
      {
        id: '3',
        headline: 'Gold ETF Inflows Hit Record High Amid Global Uncertainty',
        summary: 'Investors are flocking to gold ETFs as a safe haven amid rising geopolitical tensions and inflation concerns.',
        source: 'LiveMint',
        publishedAt: new Date(Date.now() - 7200000).toISOString(),
        sentiment: 'POSITIVE',
        relevanceScore: 92,
        category: 'ETF',
        impact: 'MEDIUM'
      },
      {
        id: '4',
        headline: 'IT Sector Faces Headwinds as US Fed Signals More Rate Hikes',
        summary: 'Technology stocks under pressure as Federal Reserve indicates continued monetary tightening could impact outsourcing demand.',
        source: 'Business Standard',
        publishedAt: new Date(Date.now() - 10800000).toISOString(),
        sentiment: 'NEGATIVE',
        relevanceScore: 75,
        category: 'SECTOR',
        impact: 'MEDIUM'
      },
      {
        id: '5',
        headline: 'Small Cap ETFs See Strong Inflows as Investors Hunt for Alpha',
        summary: 'Junior BeES and other small-cap focused ETFs attracting significant investor interest amid outperformance.',
        source: 'Zerodha',
        publishedAt: new Date(Date.now() - 14400000).toISOString(),
        sentiment: 'POSITIVE',
        relevanceScore: 85,
        category: 'ETF',
        impact: 'MEDIUM'
      }
    ];
    
    setNews(mockNews);
    setIsLoading(false);
  };

  const generateSearchResults = () => {
    const mockSearchResults: SearchEngineResult[] = [
      {
        id: '1',
        title: 'ETF Market Analysis: BeES Performance Q4 2024',
        content: 'Comprehensive analysis of Nippon India BeES ETFs showing strong performance across banking and broad market indices...',
        source: 'GROQ',
        url: 'https://groq.com/analysis/etf-bees-q4-2024',
        relevance: 98,
        timestamp: new Date().toISOString()
      },
      {
        id: '2',
        title: 'Indian Market Outlook: Technical Analysis and Predictions',
        content: 'AI-powered analysis suggests bullish momentum for Indian equities with key resistance levels and trading strategies...',
        source: 'PERPLEXITY',
        url: 'https://perplexity.ai/indian-market-outlook',
        relevance: 94,
        timestamp: new Date(Date.now() - 1800000).toISOString()
      },
      {
        id: '3',
        title: 'Banking Sector ETFs: Risk-Reward Analysis',
        content: 'Deep dive into banking sector ETFs including Bank BeES, analyzing credit growth, NPA trends, and regulatory changes...',
        source: 'WEB',
        url: 'https://example.com/banking-etf-analysis',
        relevance: 91,
        timestamp: new Date(Date.now() - 3600000).toISOString()
      }
    ];
    
    setSearchResults(mockSearchResults);
  };

  const filteredNews = news.filter(item => {
    const categoryMatch = selectedCategory === 'ALL' || item.category === selectedCategory;
    const sentimentMatch = selectedSentiment === 'ALL' || item.sentiment === selectedSentiment;
    const searchMatch = searchQuery === '' || 
      item.headline.toLowerCase().includes(searchQuery.toLowerCase()) ||
      item.summary.toLowerCase().includes(searchQuery.toLowerCase());
    
    return categoryMatch && sentimentMatch && searchMatch;
  });

  const getSentimentColor = (sentiment: string) => {
    switch (sentiment) {
      case 'POSITIVE': return 'bg-green-100 text-green-800 border-green-200';
      case 'NEGATIVE': return 'bg-red-100 text-red-800 border-red-200';
      default: return 'bg-gray-100 text-gray-800 border-gray-200';
    }
  };

  const getSentimentIcon = (sentiment: string) => {
    switch (sentiment) {
      case 'POSITIVE': return <TrendingUp className="w-4 h-4" />;
      case 'NEGATIVE': return <TrendingDown className="w-4 h-4" />;
      default: return <AlertCircle className="w-4 h-4" />;
    }
  };

  const getImpactColor = (impact: string) => {
    switch (impact) {
      case 'HIGH': return 'text-red-600';
      case 'MEDIUM': return 'text-yellow-600';
      default: return 'text-green-600';
    }
  };

  const getSourceBadge = (source: string) => {
    switch (source) {
      case 'GROQ': return 'bg-purple-100 text-purple-800 border-purple-200';
      case 'PERPLEXITY': return 'bg-blue-100 text-blue-800 border-blue-200';
      default: return 'bg-gray-100 text-gray-800 border-gray-200';
    }
  };

  if (isLoading) {
    return (
      <div className="min-h-screen bg-gray-100 flex items-center justify-center">
        <div className="text-center">
          <Newspaper className="w-12 h-12 text-blue-600 animate-pulse mx-auto mb-4" />
          <p className="text-gray-600">Loading market news...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-100">
      <div className="max-w-7xl mx-auto px-6 py-6">
        {/* Header */}
        <div className="mb-6">
          <h1 className="text-3xl font-bold text-gray-900 mb-2">Market News Analysis</h1>
          <p className="text-gray-600">Real-time market news with AI-powered sentiment analysis</p>
        </div>

        {/* Market Summary */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-6">
          <div className="bg-green-50 rounded-lg p-4 border border-green-200">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-green-800 text-sm font-medium">Positive News</p>
                <p className="text-2xl font-bold text-green-600">
                  {news.filter(n => n.sentiment === 'POSITIVE').length}
                </p>
              </div>
              <TrendingUp className="w-8 h-8 text-green-600" />
            </div>
          </div>

          <div className="bg-red-50 rounded-lg p-4 border border-red-200">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-red-800 text-sm font-medium">Negative News</p>
                <p className="text-2xl font-bold text-red-600">
                  {news.filter(n => n.sentiment === 'NEGATIVE').length}
                </p>
              </div>
              <TrendingDown className="w-8 h-8 text-red-600" />
            </div>
          </div>

          <div className="bg-blue-50 rounded-lg p-4 border border-blue-200">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-blue-800 text-sm font-medium">Market Sentiment</p>
                <p className="text-2xl font-bold text-blue-600">Bullish</p>
              </div>
              <AlertCircle className="w-8 h-8 text-blue-600" />
            </div>
          </div>

          <div className="bg-purple-50 rounded-lg p-4 border border-purple-200">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-purple-800 text-sm font-medium">High Impact</p>
                <p className="text-2xl font-bold text-purple-600">
                  {news.filter(n => n.impact === 'HIGH').length}
                </p>
              </div>
              <Clock className="w-8 h-8 text-purple-600" />
            </div>
          </div>
        </div>

        {/* Search and Filters */}
        <div className="bg-white rounded-lg shadow border border-gray-200 p-4 mb-6">
          <div className="flex flex-col md:flex-row gap-4">
            <div className="flex-1 relative">
              <Search className="w-5 h-5 absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search news articles..."
                className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
              />
            </div>

            <div className="flex gap-2">
              <select
                value={selectedCategory}
                onChange={(e) => setSelectedCategory(e.target.value)}
                className="px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
              >
                <option value="ALL">All Categories</option>
                <option value="MARKET">Market</option>
                <option value="ETF">ETF</option>
                <option value="ECONOMY">Economy</option>
                <option value="SECTOR">Sector</option>
              </select>

              <select
                value={selectedSentiment}
                onChange={(e) => setSelectedSentiment(e.target.value)}
                className="px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
              >
                <option value="ALL">All Sentiments</option>
                <option value="POSITIVE">Positive</option>
                <option value="NEGATIVE">Negative</option>
                <option value="NEUTRAL">Neutral</option>
              </select>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* News Articles */}
          <div className="lg:col-span-2">
            <div className="bg-white rounded-lg shadow border border-gray-200">
              <div className="px-6 py-4 border-b border-gray-200">
                <h2 className="text-lg font-semibold text-gray-900">Latest News</h2>
              </div>
              
              <div className="divide-y divide-gray-200">
                {filteredNews.map((article) => (
                  <div key={article.id} className="p-6 hover:bg-gray-50 transition-colors">
                    <div className="flex items-start justify-between">
                      <div className="flex-1">
                        <div className="flex items-center space-x-2 mb-2">
                          <span className={`inline-flex items-center px-2 py-1 rounded-full text-xs font-medium border ${getSentimentColor(article.sentiment)}`}>
                            {getSentimentIcon(article.sentiment)}
                            <span className="ml-1">{article.sentiment}</span>
                          </span>
                          <span className="text-xs text-gray-500">{article.category}</span>
                          <span className={`text-xs font-medium ${getImpactColor(article.impact)}`}>
                            {article.impact} Impact
                          </span>
                        </div>
                        
                        <h3 className="text-lg font-semibold text-gray-900 mb-2 hover:text-blue-600 cursor-pointer">
                          {article.headline}
                        </h3>
                        
                        <p className="text-gray-600 text-sm mb-3 line-clamp-2">
                          {article.summary}
                        </p>
                        
                        <div className="flex items-center justify-between text-xs text-gray-500">
                          <div className="flex items-center space-x-4">
                            <span>{article.source}</span>
                            <span>{new Date(article.publishedAt).toLocaleString()}</span>
                            <span>Relevance: {article.relevanceScore}%</span>
                          </div>
                          
                          <div className="flex items-center space-x-2">
                            <button className="text-gray-400 hover:text-blue-600">
                              <Bookmark className="w-4 h-4" />
                            </button>
                            <button className="text-gray-400 hover:text-blue-600">
                              <Share className="w-4 h-4" />
                            </button>
                            <button className="text-gray-400 hover:text-blue-600">
                              <ExternalLink className="w-4 h-4" />
                            </button>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* AI Search Results */}
          <div>
            <div className="bg-white rounded-lg shadow border border-gray-200 mb-6">
              <div className="px-6 py-4 border-b border-gray-200">
                <h2 className="text-lg font-semibold text-gray-900">AI Search Insights</h2>
                <p className="text-sm text-gray-600 mt-1">Powered by Groq & Perplexity</p>
              </div>
              
              <div className="p-6 space-y-4">
                {searchResults.map((result) => (
                  <div key={result.id} className="border border-gray-200 rounded-lg p-4 hover:shadow-md transition-shadow">
                    <div className="flex items-center justify-between mb-2">
                      <span className={`inline-flex items-center px-2 py-1 rounded-full text-xs font-medium border ${getSourceBadge(result.source)}`}>
                        {result.source}
                      </span>
                      <span className="text-xs text-gray-500">
                        {new Date(result.timestamp).toLocaleTimeString()}
                      </span>
                    </div>
                    
                    <h4 className="font-semibold text-gray-900 mb-2 text-sm">
                      {result.title}
                    </h4>
                    
                    <p className="text-xs text-gray-600 mb-3 line-clamp-3">
                      {result.content}
                    </p>
                    
                    <div className="flex items-center justify-between">
                      <span className="text-xs text-gray-500">
                        Relevance: {result.relevance}%
                      </span>
                      <button className="text-xs text-blue-600 hover:text-blue-800 font-medium">
                        Read More →
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Market Sentiment Analysis */}
            <div className="bg-white rounded-lg shadow border border-gray-200">
              <div className="px-6 py-4 border-b border-gray-200">
                <h2 className="text-lg font-semibold text-gray-900">Sentiment Analysis</h2>
              </div>
              
              <div className="p-6">
                <div className="mb-6">
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-sm text-gray-600">Overall Sentiment</span>
                    <span className="text-sm font-medium text-green-600">Bullish (68%)</span>
                  </div>
                  <div className="w-full bg-gray-200 rounded-full h-3">
                    <div className="bg-green-500 h-3 rounded-full" style={{width: '68%'}}></div>
                  </div>
                </div>

                <div className="space-y-4">
                  <div className="flex items-center justify-between text-sm">
                    <span className="text-gray-600">Banking Sector</span>
                    <span className="font-medium text-green-600">+2.1%</span>
                  </div>
                  <div className="flex items-center justify-between text-sm">
                    <span className="text-gray-600">IT Sector</span>
                    <span className="font-medium text-red-600">-1.3%</span>
                  </div>
                  <div className="flex items-center justify-between text-sm">
                    <span className="text-gray-600">Pharma Sector</span>
                    <span className="font-medium text-green-600">+0.8%</span>
                  </div>
                  <div className="flex items-center justify-between text-sm">
                    <span className="text-gray-600">Auto Sector</span>
                    <span className="font-medium text-gray-600">+0.2%</span>
                  </div>
                </div>

                <div className="mt-6 p-4 bg-blue-50 rounded-lg border border-blue-200">
                  <h4 className="text-sm font-medium text-blue-900 mb-2">Key Takeaways</h4>
                  <ul className="text-xs text-blue-800 space-y-1">
                    <li>• Banking sector showing strong momentum</li>
                    <li>• RBI policy stance remains neutral</li>
                    <li>• Global uncertainty creating volatility</li>
                    <li>• ETF inflows continuing to rise</li>
                  </ul>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}