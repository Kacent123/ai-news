'use client';

import { useState, useEffect } from 'react';
import Header from '@/components/Header';
import Hero from '@/components/Hero';
import CategoryFilter from '@/components/CategoryFilter';
import NewsCard from '@/components/NewsCard';
import TrendingSidebar from '@/components/TrendingSidebar';
import Footer from '@/components/Footer';

export default function Home() {
  const [articles, setArticles] = useState([]);
  const [trendingArticles, setTrendingArticles] = useState([]);
  const [featuredArticle, setFeaturedArticle] = useState(null);
  const [activeCategory, setActiveCategory] = useState('All');
  const [loading, setLoading] = useState(true);
  const [lastRefresh, setLastRefresh] = useState(null);

  // 获取新闻数据
  const fetchNews = async (category = null) => {
    setLoading(true);
    try {
      const params = new URLSearchParams();
      if (category && category !== 'All') {
        params.append('category', category);
      }
      params.append('limit', '20');

      const response = await fetch(`/api/news?${params.toString()}`);
      const data = await response.json();

      if (data.success) {
        setArticles(data.data);

        // 设置精选文章（第一条）
        if (data.data.length > 0) {
          setFeaturedArticle(data.data[0]);
        }
      }
    } catch (error) {
      console.error('Error fetching news:', error);
    } finally {
      setLoading(false);
    }
  };

  // 获取热门文章
  const fetchTrending = async () => {
    try {
      const response = await fetch('/api/news?trending=true&limit=5');
      const data = await response.json();

      if (data.success) {
        setTrendingArticles(data.data);
      }
    } catch (error) {
      console.error('Error fetching trending:', error);
    }
  };

  // 触发爬虫
  const triggerCrawl = async () => {
    try {
      const response = await fetch('/api/news', { method: 'POST' });
      const data = await response.json();

      if (data.success) {
        console.log(data.message);
        setLastRefresh(new Date());
        // 刷新新闻
        fetchNews(activeCategory);
        fetchTrending();
      }
    } catch (error) {
      console.error('Error triggering crawl:', error);
    }
  };

  // 初始化
  useEffect(() => {
    fetchNews();
    fetchTrending();
    setLastRefresh(new Date());

    // 开发环境：每分钟自动刷新
    if (process.env.NODE_ENV === 'development') {
      const interval = setInterval(() => {
        triggerCrawl();
      }, 60 * 1000); // 1分钟

      return () => clearInterval(interval);
    }
  }, []);

  // 分类切换
  useEffect(() => {
    fetchNews(activeCategory);
  }, [activeCategory]);

  return (
    <main className="min-h-screen bg-white">
      <Header />

      <Hero article={featuredArticle} />

      <CategoryFilter
        activeCategory={activeCategory}
        onCategoryChange={setActiveCategory}
      />

      <div className="w-full py-12 px-12 pb-12">
        {/* Section Header */}
        <div className="w-full flex justify-between items-center mb-8">
          <h2 className="text-black font-outfit text-3xl font-extrabold">
            Latest Articles
          </h2>
          <div className="flex items-center gap-4">
            {lastRefresh && (
              <span className="text-zinc-400 font-inter text-sm">
                Last updated: {lastRefresh.toLocaleTimeString()}
              </span>
            )}
            <button
              onClick={triggerCrawl}
              className="bg-black text-white px-4 py-2 rounded-lg text-sm font-medium hover:bg-zinc-800 transition-colors"
              disabled={loading}
            >
              {loading ? 'Loading...' : 'Refresh'}
            </button>
          </div>
        </div>

        {/* News Grid */}
        <div className="w-full flex gap-6">
          {/* Left Column - News Cards */}
          <div className="flex-1 flex flex-col gap-6">
            {loading && articles.length === 0 ? (
              <div className="text-center py-12">
                <div className="inline-block animate-spin rounded-full h-8 w-8 border-b-2 border-black"></div>
                <p className="mt-4 text-zinc-500">Loading articles...</p>
              </div>
            ) : articles.length === 0 ? (
              <div className="text-center py-12">
                <p className="text-zinc-500">No articles found. Click "Refresh" to fetch latest news.</p>
              </div>
            ) : (
              articles.map((article) => (
                <NewsCard key={article.link} article={article} />
              ))
            )}
          </div>

          {/* Right Sidebar */}
          <TrendingSidebar articles={trendingArticles} />
        </div>
      </div>

      <Footer />
    </main>
  );
}
