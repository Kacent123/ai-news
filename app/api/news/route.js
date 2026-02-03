import { getLatestNews, getNewsByCategory, searchNews, getTrendingNews } from '@/lib/db';
import { crawlAllNews } from '@/lib/crawler';

// GET - 获取新闻列表
export async function GET(request) {
  const { searchParams } = new URL(request.url);
  const category = searchParams.get('category');
  const search = searchParams.get('search');
  const trending = searchParams.get('trending');
  const limit = parseInt(searchParams.get('limit')) || 20;

  try {
    let news;

    if (trending === 'true') {
      news = getTrendingNews(limit);
    } else if (search) {
      news = searchNews(search, limit);
    } else if (category) {
      news = getNewsByCategory(category, limit);
    } else {
      news = getLatestNews(limit);
    }

    return Response.json({
      success: true,
      data: news,
      count: news.length
    });
  } catch (error) {
    return Response.json({
      success: false,
      error: error.message
    }, { status: 500 });
  }
}

// POST - 触发爬虫
export async function POST(request) {
  try {
    const count = await crawlAllNews();
    return Response.json({
      success: true,
      message: `Crawl completed. Added ${count} new articles.`
    });
  } catch (error) {
    return Response.json({
      success: false,
      error: error.message
    }, { status: 500 });
  }
}
